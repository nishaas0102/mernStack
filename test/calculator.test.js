const { add, sub, mul, div } = require('./calculator');

describe("calculator test", () => {
    test("Add 2 numbers", () => {
        expect(add(10, 20)).toBe(30);
    })
    test("sub 2 numbers", () => {
        expect(sub(30, 20)).toBe(10);
    })
    test("mul 2 numbers", () => {
        expect(mul(1, 20)).toBe(20);
    })
    test("div 2 numbers", () => {
        expect(div(20, 20)).toBe(1);
    })

})
test('Check Array',()=>{
    const course = [ 'React','Express','MongoDB'];
    expect(course).toContain('React');
})

test('Check String',()=>{
    expect('React Library').toContain('React');
})
test('Check Values',()=>{
    expect(null).toBeNull();
    expect(undefined).toBeUndefined();
    expect(true).toBeTruthy();
    expect(false).toBeFalsy();
    expect(10).toBeEqual(10);
    expect(0.3).toBe(0.3); 
})