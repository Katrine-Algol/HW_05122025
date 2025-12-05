/**
 * @typedef UserProps
 * @property {string} name
 * @property {string} lastName
 * @property {string} phone
 */


/**
 * @typedef UserItem
 * @property {string} name
 * @property {string} lastName
 * @property {string} phone
 * @property {string} id
 */



class User {
    /**
     * @param {UserProps} param 
     */
    
    constructor({name, lastName, phone}) {
        if (!name.length && !lastName.length && !phone.length) return
        
        /**
         * @type {UserItem}
         */
        this.data = {
            id: crypto.randomUUID(),
            name: name || '',
            lastName: lastName || '',
            phone: phone || ''
        }        
    }

    /**
     * 
     * @param {UserProps} newData 
     */

    edit(newData) {
        this.data = {
            ...this.data,
            ...newData
        };
    }

    get() {
        return this.data;
    }
}

let user = new User({name: 'Kate', lastName: 'Romanenko', phone: '1234567'});
let user2 = new User({name: 'Mike', lastName: 'Cat', phone: '9934567'});
console.log(user);
console.log(user2);





/**
 * @typedef UserList
 * @property {UserItem} user
 */

class Contacts {
    /** @type {Array<User>} */

    contacts = [];

    /**
     * @param {UserProps} param 
     */

    add({name, lastName, phone}) {
        let user = new User({name, lastName, phone});
        if (!name.length && !lastName.length && !phone.length) return
        this.contacts.push(user);
    }

    /**
     * @param {string} id
     * @param {UserProps} newData
     */

    edit(id, newData) {
        /** @type {User} */
        let user = this.contacts.userById[id]
        if (!user) return
        user.edit(newData)
    }

    remove(id) {
        this.contacts = this.contacts.filter(item => item.user.id !== id)
    }

    get userById() {
        return this.contacts.reduce((acc, item) => {
            acc[item.user.id] = item
            return acc
        }, {})
    }
}

let contacts = new Contacts();
console.log(contacts);

