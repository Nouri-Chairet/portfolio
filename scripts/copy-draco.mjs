import { copyFile, mkdir } from 'node:fs/promises';

const source = new URL('../node_modules/three/examples/jsm/libs/draco/gltf/', import.meta.url);
const destination = new URL('../public/draco/', import.meta.url);
const files = ['draco_decoder.wasm', 'draco_wasm_wrapper.js', 'draco_decoder.js'];

await mkdir(destination, { recursive: true });
await Promise.all(files.map(file => copyFile(new URL(file, source), new URL(file, destination))));
