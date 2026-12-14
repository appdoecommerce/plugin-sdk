import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import ts from 'typescript'

const root = process.cwd()
const catalogPath = path.join(root, 'COMPONENT-CATALOG.md')

function jsDocTags(node) {
  return ts.getJSDocTags(node).map((tag) => {
    const name = tag.tagName.getText()
    const value = tag.comment ? String(tag.comment).replace(/\s+/g, ' ').trim() : ''
    return `\`@${name}${value ? ` ${value}` : ''}\``
  })
}

function commentText(node) {
  return (node.jsDoc ?? [])
    .map((doc) => typeof doc.comment === 'string' ? doc.comment : '')
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function safeCell(value) {
  return String(value || '').replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim()
}

function readSource(sourcePath) {
  const text = fs.readFileSync(sourcePath, 'utf8')
  const source = ts.createSourceFile(sourcePath, text, ts.ScriptTarget.Latest, true)
  const interfaces = source.statements.filter(ts.isInterfaceDeclaration)
  if (!interfaces.length) return ''

  const relativePath = path.relative(root, sourcePath).replaceAll('\\', '/')
  let markdown = `\n## \`${relativePath}\`\n\n`

  for (const declaration of interfaces) {
    markdown += `### \`${declaration.name.text}\`\n\n`
    const summary = commentText(declaration)
    if (summary) markdown += `${summary}\n\n`
    markdown += '| Campo | Tipo TypeScript | Título | Detalhes e opções |\n|---|---|---|---|\n'

    for (const member of declaration.members) {
      if (!ts.isPropertySignature(member) || !member.name) continue
      const name = ts.isIdentifier(member.name) || ts.isStringLiteral(member.name)
        ? member.name.text
        : member.name.getText(source)
      const type = member.type?.getText(source) ?? 'unknown'
      const titleTag = ts.getJSDocTags(member).find((tag) => tag.tagName.text === 'title')
      const title = titleTag?.comment ? String(titleTag.comment) : ''
      const details = [commentText(member), ...jsDocTags(member)].filter(Boolean).join('; ')
      markdown += `| \`${safeCell(name)}\` | \`${safeCell(type)}\` | ${safeCell(title)} | ${safeCell(details)} |\n`
    }
    markdown += '\n'
  }

  return markdown
}

function sourceDirectories(parent) {
  const directory = path.join(root, parent)
  if (!fs.existsSync(directory)) return []
  return fs.readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.join(directory, entry.name, 'props.ts'))
    .filter((file) => fs.existsSync(file))
    .sort()
}

let output = '# Catálogo de componentes, props e opções\n\n'
output += '> Gerado a partir dos arquivos ativos `plugins/*/props.ts` e `themes/*/props.ts`. Não edite este arquivo manualmente; rode `npm run docs:catalog`.\n\n'
output += 'Cada tabela lista as interfaces, campos, tipos, títulos e anotações usadas para gerar os formulários. Os tipos e opções escritos em `props.ts` são a fonte de verdade.\n'

for (const file of [...sourceDirectories('plugins'), ...sourceDirectories('themes')]) {
  output += readSource(file)
}

fs.writeFileSync(catalogPath, output)
console.log(`Generated ${path.relative(root, catalogPath)}`)
