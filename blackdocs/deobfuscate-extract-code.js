/**
 * Extractor de código legible del malware
 * Busca fragmentos de código JavaScript real entre la ofuscación
 */

const fs = require('fs');
const malwareCode = fs.readFileSync('docs/malware-code-raw.js', 'utf8');

console.log('='.repeat(80));
console.log('EXTRACCIÓN DE CÓDIGO LEGIBLE DEL MALWARE');
console.log('='.repeat(80));

// 1. Buscar fragmentos de código JavaScript legible
console.log('\n1. FRAGMENTOS DE CÓDIGO LEGIBLE ENCONTRADOS:\n');
console.log('-'.repeat(80));

// Buscar strings que contienen código JavaScript real
const codePatterns = [
  /require\s*\(\s*["'][^"']+["']\s*\)/g,
  /process\.env\.[A-Z_]+/g,
  /path\.join\s*\([^)]+\)/g,
  /fs\.[a-zA-Z]+\s*\(/g,
  /os\.[a-zA-Z]+\s*\(/g,
  /exec[A-Za-z]*\s*\(/g,
  /spawn\s*\(/g,
  /\.post\s*\(`[^`]*`/g,
  /axios\.[a-z]+/g,
  /clipboard/gi,
  /password/gi,
  /keychain/gi,
  /wallet/gi,
  /crypto/gi,
  /masterKey/gi,
  /decrypt/gi,
  /encrypt/gi,
];

const foundCode = new Set();
codePatterns.forEach(pattern => {
  const matches = malwareCode.match(pattern) || [];
  matches.forEach(m => foundCode.add(m));
});

console.log('Fragmentos de código encontrados:');
[...foundCode].sort().forEach((code, i) => {
  console.log(`  ${(i+1).toString().padStart(3)}. ${code}`);
});

// 2. Extraer strings con escape sequences que contienen código
console.log('\n\n2. STRINGS CON CÓDIGO ESCAPADO:\n');
console.log('-'.repeat(80));

const escapedStrings = malwareCode.match(/"[^"]*\\x[0-9a-fA-F]{2}[^"]*"/g) || [];
const decodedStrings = escapedStrings.map(s => {
  try {
    // Decodificar escape sequences
    return s.replace(/\\x([0-9a-fA-F]{2})/g, (_, hex) => 
      String.fromCharCode(parseInt(hex, 16))
    );
  } catch(e) {
    return s;
  }
});

// Filtrar strings interesantes
const interestingDecoded = decodedStrings.filter(s => 
  s.length > 10 && (
    s.includes('path') ||
    s.includes('file') ||
    s.includes('process') ||
    s.includes('env') ||
    s.includes('exec') ||
    s.includes('crypto') ||
    s.includes('password') ||
    s.includes('key') ||
    s.includes('wallet') ||
    s.includes('clipboard') ||
    s.includes('http') ||
    s.includes('post') ||
    s.includes('send') ||
    s.includes('upload')
  )
);

console.log(`Encontrados ${interestingDecoded.length} strings con código:`);
interestingDecoded.slice(0, 100).forEach((s, i) => {
  console.log(`\n${(i+1).toString().padStart(3)}. ${s}`);
});

// 3. Buscar el código después del array de strings (código real)
console.log('\n\n3. BUSCANDO CÓDIGO EJECUTABLE REAL:\n');
console.log('-'.repeat(80));

// Buscar patrones de código real después de la ofuscación
const realCodePatterns = [
  /try\s*\{\s*const\s+os\s*=\s*require/g,
  /const\s+[a-zA-Z_]+\s*=\s*require\s*\(/g,
  /function\s+[a-zA-Z_]+\s*\([^)]*\)\s*\{[^}]{50,}/g,
  /async\s+function\s+[a-zA-Z_]+/g,
  /\.post\s*\(\s*`[^`]+`/g,
  /execSync\s*\([^)]+\)/g,
];

realCodePatterns.forEach(pattern => {
  const matches = malwareCode.match(pattern) || [];
  if (matches.length > 0) {
    console.log(`\nPatrón: ${pattern}`);
    matches.slice(0, 5).forEach(m => {
      console.log(`  - ${m.substring(0, 200)}...`);
    });
  }
});

// 4. Extraer la parte final del código (menos ofuscada)
console.log('\n\n4. CÓDIGO AL FINAL DEL ARCHIVO (menos ofuscado):\n');
console.log('-'.repeat(80));

// Los últimos 5000 caracteres suelen tener código más legible
const lastPart = malwareCode.slice(-10000);

// Buscar líneas con código legible
const lines = lastPart.split(/[;\n]/);
const readableLines = lines.filter(line => {
  const trimmed = line.trim();
  return trimmed.length > 20 && (
    trimmed.includes('require') ||
    trimmed.includes('process') ||
    trimmed.includes('path') ||
    trimmed.includes('fs.') ||
    trimmed.includes('os.') ||
    trimmed.includes('exec') ||
    trimmed.includes('function') ||
    trimmed.includes('const ') ||
    trimmed.includes('let ') ||
    trimmed.includes('async') ||
    trimmed.includes('await') ||
    trimmed.includes('.post') ||
    trimmed.includes('http')
  );
});

console.log('Líneas legibles encontradas:');
readableLines.slice(0, 50).forEach((line, i) => {
  console.log(`\n${(i+1).toString().padStart(3)}. ${line.trim().substring(0, 150)}`);
});

// 5. Buscar variables de entorno específicas
console.log('\n\n5. VARIABLES DE ENTORNO BUSCADAS:\n');
console.log('-'.repeat(80));

const envVars = malwareCode.match(/env\.[A-Z_]+|process\.env\.[A-Z_]+|\.env\.[A-Z_]+/g) || [];
const uniqueEnvVars = [...new Set(envVars)];
console.log('Variables de entorno detectadas:');
uniqueEnvVars.forEach(v => console.log(`  - ${v}`));

// 6. Buscar rutas de archivos
console.log('\n\n6. RUTAS DE ARCHIVOS DETECTADAS:\n');
console.log('-'.repeat(80));

const pathPatterns = [
  /["'][\/\\][^"']*["']/g,
  /path\.join\s*\([^)]+\)/g,
  /["']~\/[^"']*["']/g,
  /["']\.\/[^"']*["']/g,
  /["']%[A-Z]+%[^"']*["']/g,
];

const foundPaths = new Set();
pathPatterns.forEach(pattern => {
  const matches = malwareCode.match(pattern) || [];
  matches.forEach(m => {
    if (m.length > 5 && m.length < 200) {
      foundPaths.add(m);
    }
  });
});

console.log('Rutas encontradas:');
[...foundPaths].slice(0, 50).forEach(p => console.log(`  - ${p}`));

// 7. Guardar código extraído
console.log('\n\n7. GUARDANDO CÓDIGO EXTRAÍDO:\n');
console.log('-'.repeat(80));

const extractedCode = {
  codeFragments: [...foundCode],
  decodedStrings: interestingDecoded,
  envVars: uniqueEnvVars,
  paths: [...foundPaths],
  readableLines: readableLines.map(l => l.trim())
};

fs.writeFileSync('docs/malware-extracted-code.json', JSON.stringify(extractedCode, null, 2));
console.log('Código extraído guardado en: docs/malware-extracted-code.json');

// 8. Crear resumen legible
const summary = `
# CÓDIGO MALICIOSO EXTRAÍDO

## Módulos Requeridos
${[...foundCode].filter(c => c.includes('require')).join('\n')}

## Variables de Entorno Buscadas
${uniqueEnvVars.join('\n')}

## Rutas de Archivos
${[...foundPaths].slice(0, 30).join('\n')}

## Fragmentos de Código
${interestingDecoded.slice(0, 50).join('\n\n')}

## Líneas Legibles
${readableLines.slice(0, 30).join('\n')}
`;

fs.writeFileSync('docs/malware-code-summary.md', summary);
console.log('Resumen guardado en: docs/malware-code-summary.md');

console.log('\n' + '='.repeat(80));
console.log('EXTRACCIÓN COMPLETADA');
console.log('='.repeat(80));
