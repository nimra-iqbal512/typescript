# Introduction to typescript
- A brief introduction to understand the need of typescript

## Tutorial Reference
- YouTube Channel: [Chai aur Code]
- Playlist: [Chai aur Typescript]
- Tutorial: [Second video of playlist - Introduction to Typescript](https://youtu.be/COFQ-wrn9P4?si=qCNRGcxnfTU2DP4k)

## Reason of developing typescript despite having javascript
- Typescript was built with the intention to make the JS more powerful and more useful in production.
- see **js vs ts.png** in the same directory

### basic.js
- We can pass any type of data to the function.
```js
    function greet(name) {
        return "Hello, " + name;
    }

    console.log(greet("Nimra"));
    console.log(greet(5));
    console.log(greet(true));
```
- We can write the exactly same js code in ts
- Just change the file extension from **basic.js** to **basic.ts**

### basic.ts
```ts
    function greet(name) {
        return "Hello, " + name;
    }

    console.log(greet("Nimra"));
    console.log(greet(5));
    console.log(greet(true));
```
- It will give some error, because we are not passing any specific datatype in the function. It has 'any' type.

### data types
- while writing code in javascript, we don't define any data type. 
- But typescript comes with the data types

### Issues of Javascript
- **Freedom:** We have freedom to write code. We can pass any kind of data into any function, store any kind of data to a variable.
- **Loose Docs:** There are many tools in corporation where we enter the code, and they generate the documentation. *JS Docs* is a tool that generates a documentation with asterics, etc. but that is just a recommendation, not the enforcement. This is because the code lacks types.
- **Developer Tooling:** In browser dev tools (that we open from inspect), sometimes we have to see things like react states, or id stored in redux. It sometimes not work well with JS.
- **AI:** AI produces comparatively less bugs with TS, because it knows the types of data.

### Facts about Typescript
- **Add on:** Typescript is an add-on on JS. It's not a standalone language.
- **Execution of TS:** Typescript never runs itself. TS undergoes a process that converts it to the JS. (process details we'll see next)

### Features provided by TS:
- **type checker**
- **consistency:** as type checker makes sure that same type of data is being used every where in code, so it introduces consistency in the code.
- **easier to maintain large codebases:** TS is easier to manage to some extent. By immediately seeing a function, we can get to know arguments of what data type it is accepting and what data type it is returning.

### Converting js to ts
- It tells the function will receive string as an argument and will return a string as well
```ts
    function greet2(name: string): string {
        // return "Hello, " + name;
        return `Hello, ${name}`;
    }
    console.log(greet2("Nimra"));
    console.log(greet2(true));  // Error: Argument of type 'boolean' is not assignable to parameter of type 'string'.
```

### Typescript Background
- Its a place to practice typescript online.