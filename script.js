const urlBase = 'https://jsonplaceholder.typicode.com/posts';
let post = []; // Iniciamos los posteos como un array vacio

function getData(){
    fetch(urlBase)
    .then(res => res.json())
    .then(data => {
        post = data
        // Metodo para mostrar la informacion
        renderPostList(post)
    })
    .catch(error => console.error('Error al llamar a la api', error))
}


function renderPostList(post){
    const postList = document.getElementById('postList');
    postList.innerHTML = '';

    post.forEach(post => {
        //Creamos por cada iteracion el elemento "li" para insertarlo en la lista despordenada
        const listItem = document.createElement('li'); 
        //Le agregamos una clase para los estilos
        listItem.classList.add('postItem');
        //Insertamos el render de la info en HTML con los datos correspondientes por cada iteracion
        listItem. innerHTML = 
        `
            <strong>${post.title}</strong>
            <p>${post.body}</p>
            <button onclick = "editPost(${post.id})">Editar</button>
            <button onclick = "deletedPost(${post.id})">Borrar</button>
            
            <div id="editForm-${post.id}" class="editForm" style="display:none">    
                <label for="editTitle"> Title: </label>
                <input type="text" id="editTitle-${post.id}" value="${post.title}" required></input>
                <label for="editBody">Comentario:</label>
                <textarea id="editBody-${post.id}" required>${post.body}</textarea>
                <button onclick="updatePost(${post.id})">Actualizar</button>
            </div>
        `
        postList.appendChild(listItem);
    })
}


function postData(){
    const postTitleInput = document.getElementById('postTitle');
    const postBodyInput = document.getElementById('postBody');
    const postTitle = document.getElementById('postTitle').value;
    const postBody = document.getElementById('postBody').value;

    if(postBody.trim() == '' || postTitle.trim() == ''){
        alert('Los campos son obligatorios')
        return
    }
    fetch(urlBase,{
        method: 'POST',
        body: JSON.stringify({
            title: postTitle,
            body: postBody,
            userId: 1,
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        }
    })
    .then(res => res.json())
    .then(data => {
        post.unshift(data)
        renderPostList(post);
        postTitleInput.value = ''
        postBodyInput.value = ''
    })
    .catch(error => console.error('Error al crear el posteo',error))
}


function editPost(id){
    const editForm = document.getElementById(`editForm-${id}`)
    editForm.style.display = editForm.style.display === 'none' ? 'block' : 'none';

}

function updatePost(id){
    const editTitle = document.getElementById(`editTitle-${id}`).value
    const editBody = document.getElementById(`editBody-${id}`).value

    fetch(`${urlBase}/${id}`, {
        method: 'PUT',
        body: JSON.stringify({
            id: id,
            title: editTitle,
            body: editBody,
            userId: 1,
    }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        }
    })
    .then(res => res.json())
    .then(data => {
        const index = post.findIndex(p => p.id === data.id);
    if(index !== -1){
        post[index] = data;
    } else {
        alert('Hubo un error al actualizar la info del posteo');
    }

        renderPostList(post)
    })
    .catch(error => console.error('Error al actualizar el posteo',error))
}


function deletedPost(id){
    fetch(`${urlBase}/${id}`,{
        method: 'DELETE',
    })
    .then(res => {
        if(res.ok){
            post = post.filter(p => p.id != id)
            renderPostList(post);
        }else{
            alert('Hubo un error y no se pudo eliminar el posteo')
        }
    }).catch(error => console.error('Hubo un error', error)
    )
}