# Typescript setup in project
- Setting up the typescript in the project.

## Tutorial Reference
- YouTube Channel: [Chai aur Code]
- Playlist: [Chai aur Typescript]
- Tutorial: [Fourth video of playlist - How to setup Typescript in project](https://youtu.be/4O4Y1TJz3F0?si=om171FybG9_54cbY)

### Ways to Download Typescript
- Typescript can either be installed *globally* or at a *project level*. We prefer installing at project level.

### Steps to Download Typescript
```bash
    npm init -y
```
- This will produce a package.json file.

```bash
    npm i -D typescript
```
- This will add typescript as *devDependencies* in package.json.

```bash
    npx tsc --init
```
- *tsc* is the typescript compiler in node modules. 
- It initializes a typescript project and creates a tsconfig.json file.

**tsconfig.json**
```json
    // File Layout
    "rootDir": "./src",
    "outDir": "./dist",

    // Environment Settings
    // See also https://aka.ms/tsconfig/module
    "module": "nodenext",
    "target": "esnext",
```
- The *rootDir* and *outDir* is important as they tell where our code files should be. The *target* is also considered important.

**src and dist folders:** Create an src folder and a dist folder at root level. A file *index.ts* inside the src folder.
- The *index.ts* has the following code.
```ts
    function greet(name: string): string {
    return `Hello, ${name}!`;
    }

    const userName: string = "Nimra";
    console.log(greet(userName));
```

```bash
    npx tsc
```
This bash command executes the code and converts to .js and other types. The *index.js* file is stored in dist folder.

```bash
    node dist/index.js
```
- This bash command will execute the js converted code.

```json
    "scripts": {
        "start": "node dist/index.js",
        "dev": "npx tsc"
    },
```
- We can also write scripts like these in package.json.