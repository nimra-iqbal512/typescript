# Typescript setup in project
- Setting up the typescript in the project.

## Tutorial Reference
- YouTube Channel: [Chai aur Code]
- Playlist: [Chai aur Typescript]
- Tutorial: [Fifth video of playlist - Type Annotation And Inference](https://youtu.be/mUz7nbbZJc0?si=GssA0FKLjARE5xbO)

### Inference and Annotation
- **Inference:** khud hi smj jaye ga
- **Annotation:** Usy smjhana pry ga
We will create a new file *typesInTs.ts*.

### Type Inference
```ts
    let drink = "chai"

    // drink = 5;  // ERROR! Type 'number' is not assignable to type 'string'
```
Now TS will implicitly know that the String value has to be assigned to chai. Now, if we try to assign any other type of value to drink, i.e. drink = 5, TS will throw error.

```ts
    let cups = Math.random() > 0.5 ? 10 : 5;
```
TS implicitly knows that cups will accept the number value.

```ts
    let cups2 = Math.random() > 0.5 ? 10 : '5';
```
TS implicitly knows that cups will accept either number or string value.

**Conclusion** TS understands on its own about default data types. This is know as *type inferencing*.

### Type Annotations
Explicitly informing about data types.
```ts
    let chaiFlavour:string = "masala chai";
    chaiFlavour = "ginger chai";
```

```ts
    let chaiOrder:number = 5;
    let isTasty:boolean = true;
```