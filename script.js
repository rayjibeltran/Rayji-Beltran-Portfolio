function openWindow(id){

    document
        .querySelectorAll('.window')
        .forEach(window => {

            window.classList.add('hidden');
    });

    document
        .getElementById(id)
        .classList.remove('hidden');    
}

function goHome(){

    document
        .querySelectorAll('.window')
        .forEach(window => {    
            window.classList.add('hidden');
        });
    document
        .getElementById('home')
        .classList.remove('hidden');
}
