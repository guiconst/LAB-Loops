let contacts = ["Alice Souza", "Bruno Lima", "Carla Mendes"];

while (true) {
    let cmd = prompt("first / last / all / new / quit");

    if (cmd === "first") {
        console.log(contacts[0]);
    } else if (cmd === "last") {
        console.log(contacts[contacts.length - 1]);
    } else if (cmd === "all") {
        for (const contact of contacts) {
            console.log(contact);
        }
    } else if (cmd === "new") {
        let name = prompt("Nome do contato:");
        contacts.push(name);
    } else if (cmd === "quit") {
        break;
    }
}

// first --> acessa contacts[0]
// last --> acessa contacts[contacts.length - 1]
// all --> usa um loop for-of para percorrer todos os contatos
// new --> pede o nome e empurra para o array com push()
// quit --> quebra o loop com a condição while (running) ficando false