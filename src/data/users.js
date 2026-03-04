const usersData = [
    {
        name: 'Franco',
        lastname: 'Diaz',
        email: 'franco@franco.com',
        password: '12345678'
    }, {
        name: 'Jose',
        lastname: 'Diaz',
        email: 'jose@jose.com',
        password: '12345678'
    },{
        name: 'Jose1',
        lastname: 'Diaz1',
        email: 'jose1@jose1.com',
        password: '12345678'
    }
];

function loadUsers() {
    const currentUsers = localStorage.getItem('users');
    if (!currentUsers) {
        localStorage.setItem('users', JSON.stringify(usersData));
        return;
    }
}

export {
    loadUsers
}
