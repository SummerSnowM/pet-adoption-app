const pets = [];

function addPet() {
  const name = prompt('Enter pet name: ');
  const type = prompt("Enter pet's type:");
  const age = prompt("Enter pet's age: ");

  if (name != '') {
    const pet = {
      name: name,
      type: type,
      age: age,
    };

    pets.push(pet);
    document.getElementById(
      'pet-message'
    ).innerText = `${pet.name} added to your collection!`;
  }
}

function viewPets() {
  if (pets.length != 0) {
    document.getElementById('pet-message').innerText = 'Pet Collection:\n';
    for (const pet of pets) {
      document
        .getElementById('pet-message')
        .append(`Name: ${pet.name}, Type: ${pet.type}, Age: ${pet.age}`);
    }
  } else {
    document.getElementById('pet-message').innerText =
      "You haven't added any pets yet!";
  }
}
