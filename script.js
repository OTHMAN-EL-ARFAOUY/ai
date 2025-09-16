document.addEventListener('DOMContentLoaded', function handleReady(){
    var button = document.getElementById('view-projects');
    if(!button) return;
    button.addEventListener('click', function(){
        // Navigate to the Vite React portfolio app if present
        // Falls back to /portfolio/index.html which exists in this workspace
        var target = '/portfolio/index.html';
        if (location.pathname.toLowerCase().includes('/portfolio')) return;
        window.location.href = target;
    });
});


