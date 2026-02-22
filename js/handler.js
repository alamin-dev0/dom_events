document.getElementById('btn-update-tile')
    .addEventListener('click', function () {
        // console.log('button clicked')
        const pageTitleElement = document.getElementById('page-title')
        pageTitleElement.innerText = 'Updated Event title , Your event has been updated'
    })

document.getElementById('btn-login')
    .addEventListener('click', function () {
        const userInfoEl = document.getElementById('user-info')
        userInfoEl.innerText = 'User logged in successfully'
    })


// set event listener
document.getElementById('btn-update')
    .addEventListener('click', function () {
        // 2. get the text from the input field
        const inputName = document.getElementById('input-name')
        const name = inputName.value;
        // console.log(name)

        // set the name 
        const nameP = document.getElementById('name')
        nameP.innerText = name;
    })