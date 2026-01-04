/**
 * Script avanzado para desofuscar el código malicioso
 * Técnica: Extraer el array de strings y decodificarlos
 * NO EJECUTA el código malicioso - solo análisis estático
 */

const fs = require('fs');

const malwareCode = fs.readFileSync('docs/malware-code-raw.js', 'utf8');

console.log('='.repeat(80));
console.log('DESOFUSCACIÓN AVANZADA DEL MALWARE');
console.log('='.repeat(80));

// 1. Extraer el array de strings ofuscados
console.log('\n1. EXTRAYENDO ARRAY DE STRINGS...\n');

// Buscar patrones de arrays de strings
const arrayPattern = /\[([^\]]{1000,})\]/g;
let match;
const stringArrays = [];

// Buscar strings entre comillas simples en el código
const singleQuoteStrings = malwareCode.match(/'([^']{3,50})'/g) || [];
const uniqueStrings = [...new Set(singleQuoteStrings)].map(s => s.slice(1, -1));

console.log(`Encontrados ${uniqueStrings.length} strings únicos entre comillas simples`);
console.log('\nPrimeros 100 strings extraídos:');
console.log('-'.repeat(80));

uniqueStrings.slice(0, 100).forEach((str, i) => {
  // Intentar decodificar si parece Base64
  let decoded = '';
  try {
    if (str.match(/^[A-Za-z0-9+/=]{4,}$/)) {
      const dec = Buffer.from(str, 'base64').toString('utf8');
      if (dec.match(/^[\x20-\x7E]+$/)) {
        decoded = ` => "${dec}"`;
      }
    }
  } catch(e) {}
  
  console.log(`${(i+1).toString().padStart(3)}. "${str}"${decoded}`);
});

// 2. Buscar funciones de decodificación
console.log('\n\n2. FUNCIONES DE DECODIFICACIÓN DETECTADAS:');
console.log('-'.repeat(80));

// Buscar patrones de funciones decodificadoras
const decoderPatterns = [
  /function\s+(_0x[a-f0-9]+)\s*\([^)]*\)\s*\{[^}]*return[^}]*\}/g,
  /const\s+(_0x[a-f0-9]+)\s*=\s*function/g,
  /(_0x[a-f0-9]+)\s*=\s*\([^)]*\)\s*=>/g
];

const decoderFunctions = new Set();
decoderPatterns.forEach(pattern => {
  let m;
  while ((m = pattern.exec(malwareCode)) !== null) {
    decoderFunctions.add(m[1]);
  }
});

console.log(`Encontradas ${decoderFunctions.size} posibles funciones decodificadoras`);
console.log('Primeras 20:', [...decoderFunctions].slice(0, 20).join(', '));

// 3. Extraer strings que parecen ser palabras clave
console.log('\n\n3. PALABRAS CLAVE IDENTIFICADAS:');
console.log('-'.repeat(80));

const keywords = uniqueStrings.filter(s => {
  // Filtrar strings que parecen ser palabras o comandos
  return s.match(/^[a-zA-Z][a-zA-Z0-9_]*$/) && s.length > 2 && s.length < 30;
});

console.log(`Encontradas ${keywords.length} posibles palabras clave:`);
keywords.slice(0, 50).forEach((kw, i) => {
  console.log(`  ${(i+1).toString().padStart(2)}. ${kw}`);
});

// 4. Buscar strings que contengan palabras sospechosas
console.log('\n\n4. STRINGS SOSPECHOSOS (contienen palabras clave de malware):');
console.log('-'.repeat(80));

const suspiciousKeywords = [
  'clipboard', 'paste', 'copy', 'wallet', 'address', 'bitcoin', 'ethereum',
  'private', 'key', 'seed', 'mnemonic', 'password', 'credential', 'token',
  'exec', 'spawn', 'shell', 'cmd', 'powershell', 'bash', 'terminal',
  'http', 'https', 'url', 'request', 'post', 'get', 'send', 'receive',
  'file', 'read', 'write', 'path', 'directory', 'folder',
  'process', 'env', 'system', 'os', 'platform', 'arch',
  'interval', 'timeout', 'setInterval', 'setTimeout',
  'replace', 'match', 'regex', 'pattern',
  'encode', 'decode', 'base64', 'hex', 'buffer',
  'crypto', 'hash', 'encrypt', 'decrypt'
];

const suspiciousStrings = uniqueStrings.filter(s => {
  const lower = s.toLowerCase();
  return suspiciousKeywords.some(kw => lower.includes(kw));
});

console.log(`Encontrados ${suspiciousStrings.length} strings sospechosos:`);
suspiciousStrings.forEach((s, i) => {
  console.log(`  ${(i+1).toString().padStart(2)}. "${s}"`);
});

// 5. Buscar patrones de URLs o IPs
console.log('\n\n5. POSIBLES URLs/IPs/DOMINIOS:');
console.log('-'.repeat(80));

const urlPatterns = [
  /https?:\/\/[^\s"']+/gi,
  /\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/g,
  /[a-z0-9][-a-z0-9]*\.[a-z]{2,}/gi
];

urlPatterns.forEach(pattern => {
  const matches = malwareCode.match(pattern) || [];
  if (matches.length > 0) {
    console.log(`Patrón ${pattern}:`);
    [...new Set(matches)].slice(0, 10).forEach(m => console.log(`  - ${m}`));
  }
});

// 6. Extraer el array principal de strings (técnica específica para este ofuscador)
console.log('\n\n6. EXTRAYENDO ARRAY PRINCIPAL DE STRINGS:');
console.log('-'.repeat(80));

// Buscar el array _0x526f o similar que contiene todos los strings
const mainArrayMatch = malwareCode.match(/const\s+_0x[a-f0-9]+\s*=\s*\[([^\]]+)\]/);
if (mainArrayMatch) {
  const arrayContent = mainArrayMatch[1];
  const strings = arrayContent.match(/'[^']+'/g) || [];
  console.log(`Array principal encontrado con ${strings.length} strings`);
  
  // Mostrar los primeros 50
  console.log('\nPrimeros 50 strings del array principal:');
  strings.slice(0, 50).forEach((s, i) => {
    const clean = s.slice(1, -1);
    console.log(`  ${(i+1).toString().padStart(2)}. ${clean}`);
  });
}

// 7. Buscar la función _0x526f que retorna el array
console.log('\n\n7. BUSCANDO FUNCIÓN QUE RETORNA EL ARRAY DE STRINGS:');
console.log('-'.repeat(80));

const funcArrayMatch = malwareCode.match(/function\s+(_0x[a-f0-9]+)\s*\(\)\s*\{\s*const\s+_0x[a-f0-9]+\s*=\s*\[/);
if (funcArrayMatch) {
  console.log(`Función encontrada: ${funcArrayMatch[1]}`);
  
  // Extraer el contenido del array dentro de la función
  const startIndex = malwareCode.indexOf(funcArrayMatch[0]);
  const arrayStart = malwareCode.indexOf('[', startIndex);
  let bracketCount = 1;
  let arrayEnd = arrayStart + 1;
  
  while (bracketCount > 0 && arrayEnd < malwareCode.length) {
    if (malwareCode[arrayEnd] === '[') bracketCount++;
    if (malwareCode[arrayEnd] === ']') bracketCount--;
    arrayEnd++;
  }
  
  const fullArray = malwareCode.substring(arrayStart, arrayEnd);
  const allStrings = fullArray.match(/'[^']+'/g) || [];
  
  console.log(`\nArray completo extraído: ${allStrings.length} strings`);
  
  // Guardar todos los strings en un archivo
  const cleanStrings = allStrings.map(s => s.slice(1, -1));
  fs.writeFileSync('docs/malware-strings-extracted.txt', cleanStrings.join('\n'));
  console.log('Strings guardados en: docs/malware-strings-extracted.txt');
  
  // Mostrar strings interesantes
  console.log('\n\nSTRINGS MÁS INTERESANTES (filtrados):');
  console.log('-'.repeat(80));
  
  const interestingStrings = cleanStrings.filter(s => {
    // Filtrar strings que parecen ser código o comandos
    return s.length > 5 && (
      s.includes('child') ||
      s.includes('process') ||
      s.includes('exec') ||
      s.includes('spawn') ||
      s.includes('clipboard') ||
      s.includes('wallet') ||
      s.includes('address') ||
      s.includes('http') ||
      s.includes('socket') ||
      s.includes('connect') ||
      s.includes('send') ||
      s.includes('receive') ||
      s.includes('file') ||
      s.includes('read') ||
      s.includes('write') ||
      s.includes('path') ||
      s.includes('home') ||
      s.includes('user') ||
      s.includes('env') ||
      s.includes('platform') ||
      s.includes('win32') ||
      s.includes('linux') ||
      s.includes('darwin') ||
      s.includes('powershell') ||
      s.includes('cmd') ||
      s.includes('bash') ||
      s.includes('interval') ||
      s.includes('timeout') ||
      s.includes('replace') ||
      s.includes('crypto') ||
      s.includes('bitcoin') ||
      s.includes('ethereum') ||
      s.includes('0x') ||
      s.match(/^[13][a-km-zA-HJ-NP-Z1-9]{25,34}$/) || // Bitcoin address
      s.match(/^0x[a-fA-F0-9]{40}$/) // Ethereum address
    );
  });
  
  interestingStrings.forEach((s, i) => {
    console.log(`  ${(i+1).toString().padStart(3)}. "${s}"`);
  });
}

// 8. Análisis de estructura del código
console.log('\n\n8. ESTRUCTURA DEL CÓDIGO:');
console.log('-'.repeat(80));

// Contar IIFEs (Immediately Invoked Function Expressions)
const iifes = malwareCode.match(/\(function\s*\([^)]*\)\s*\{/g) || [];
console.log(`IIFEs encontradas: ${iifes.length}`);

// Buscar llamadas a eval o Function
const evalCalls = malwareCode.match(/eval\s*\(/g) || [];
const functionCalls = malwareCode.match(/new\s+Function\s*\(/g) || [];
console.log(`Llamadas a eval(): ${evalCalls.length}`);
console.log(`Llamadas a new Function(): ${functionCalls.length}`);

// Buscar require()
const requireCalls = malwareCode.match(/require\s*\(\s*['"][^'"]+['"]\s*\)/g) || [];
console.log(`\nLlamadas a require():`);
[...new Set(requireCalls)].forEach(r => console.log(`  - ${r}`));

console.log('\n' + '='.repeat(80));
console.log('DESOFUSCACIÓN COMPLETADA');
console.log('='.repeat(80));
console.log('\nArchivos generados:');
console.log('  - docs/malware-strings-extracted.txt (todos los strings)');
