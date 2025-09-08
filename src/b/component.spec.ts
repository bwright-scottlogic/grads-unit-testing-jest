import { Profile, User } from './component';

describe('Profile', () => {
    let component: Profile;

    beforeEach(() => {
        component = new Profile();
    });

    it('should correctly identify that the user is an admin', () => {
        component.user = <User>{ isAdmin: true };
        expect(component.isAdmin).toBeTruthy();
    });

    it("should correctly identify that the user isn't an admin", () => {
        component.user = <User>{ isAdmin: false };
        expect(component.isAdmin).toBeFalsy();
    });

    it("should correctly identify that the profile's name is John", () => {
        component.user = <User>{ name: 'John' };
        expect(component.user.name).toEqual('John');
    });

    it("should correctly identify that the profile w/ an undefined user isn't an admin", () => {
        expect(component.isAdmin).toEqual(false);
    });
});
