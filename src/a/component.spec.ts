import { Calculator } from './component';

describe('Calculator', () => {
    let component: Calculator;

    beforeEach(() => {
        component = new Calculator();
    });

    it('should add a and b correctly', () => {
        expect(component.add(1, 2)).toEqual(3);
    });

    it('should subtract a and b correctly', () => {
        expect(component.subtract(3, 2)).toEqual(1);
    });

    it('should sum all numbers correctly', () => {
        const numArray = [1, 2, 3];
        expect(component.sum(numArray)).toEqual(6);
    });
});
