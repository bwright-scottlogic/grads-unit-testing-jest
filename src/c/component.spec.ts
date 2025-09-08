import { SimpleBank } from './component';

describe('SimpleBank', () => {
    let component: SimpleBank;

    beforeEach(() => {
        component = new SimpleBank();
    });

    it('should get the account balance', () => {
        expect(component.balance).toEqual(0);
    });

    it('should error if trying to deposit 0 or less', () => {
        expect(() => component.deposit(-1)).toThrow();
    });

    it("shouldn't error if trying to deposit a positive number", () => {
        expect(() => component.deposit(1)).not.toThrow();
    });

    it('should successfully update the balance', () => {
        component.deposit(1);

        expect(component.balance).toEqual(1);
    });

    it('should error if trying to withdraw less than 1', () => {
        expect(() => component.withdraw(-1)).toThrow();
    });

    it('should error if balance is insufficient for the withdrawal', () => {
        expect(() => component.withdraw(1)).toThrow();
    });

    it("shouldn't error if trying to withdraw more than 0 and balance sufficient", () => {
        component.deposit(1);
        expect(() => component.withdraw(1)).not.toThrow();
    });
});
