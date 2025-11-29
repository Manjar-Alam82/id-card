let arr = [
  {
    name: 'Manjar alam',
    image: 'https://i.pinimg.com/originals/9e/59/b7/9e59b78579b25c3c422db4fb75d54501.png',
    profession: 'Web developer',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore libero...',
  },
  {
    name: ' Dilshad diwan',
    image: 'https://static.vecteezy.com/system/resources/previews/029/560/101/large_2x/boy-goes-to-school-free-photo.jpg',
    profession: 'Frontend developer',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore libero...',
  },
  {
    name: 'Md sahil',
    image: 'https://cdn.pixabay.com/photo/2023/06/01/14/11/ai-generated-8033671_960_720.png',
    profession: 'Backend developer',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore libero...',
  },
  {
    name: 'Ejaz ahmad',
    image: 'https://img.freepik.com/premium-photo/photo-boy-cute-boy-character_911060-18959.jpg',
    profession: 'Web developer',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore libero...',
  },
];

let sum = '';

arr.forEach(function(elem) {
  sum += `<div class="card">
    <img src="${elem.image}" alt="">
    <h1>${elem.name}</h1>
    <h2>${elem.profession}</h2>
    <p>${elem.description}</p>
  </div>`;
});

let main = document.querySelector('main');
main.innerHTML = sum;
