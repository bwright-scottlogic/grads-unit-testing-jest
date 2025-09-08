import { Component, User } from './component';

describe('Component', () => {
    let component: Component;
    beforeEach(() => {
        component = new Component();
    });

    it('should correctly identify the user age', () => {
        component.setUser(mockUser());
        expect(component.age).toEqual(mockUser().age);
    });

    it('should throw on get age if user is undefined', () => {
        expect(() => {
            component.setUser(void 0);
            component.age;
        }).toThrow();
    });

    it('should increment the age of the user', () => {
        component.setUser(mockUser());
        component.incrementAge();
        expect(component.age).toEqual(mockUser().age + 1);
    });

    it('should throw on increment age if user is undefined', () => {
        expect(() => {
            component.setUser(void 0);
            component.incrementAge();
        }).toThrow();
    });

    it('should decrement the age of the user', () => {
        component.setUser(mockUser());
        component.decrementAge();
        expect(component.age).toEqual(mockUser().age - 1);
    });

    it('should throw on decrement age if user is undefined', () => {
        expect(() => {
            component.setUser(void 0);
            component.decrementAge();
        }).toThrow();
    });

    function mockUser(): User {
        return <User>{ id: 'foo', name: 'bar', age: 40 };
    }
});
