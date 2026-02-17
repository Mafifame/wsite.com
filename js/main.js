//Simuler un suivi de commande
document.getElementById("trackForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const order = document.getElementById("orderNumber").value;
  const result = document.getElementById("trackResult");
  
  result.innerHTML = "Commande <b>" + order + "</b> : En cours de livraison 🚚";
});

//Afficher le contenu du menu hamburger sur mobile
function myFunction(){
  document.getElementById("myDropdown").classList.toggle("show");
}
window.onclick = function(event) {

  if (!event.target.matches('.menu')) {

    var dropdowns = document.getElementsByClassName("contenu");

    for (var i = 0; i < dropdowns.length; i++) {
      var openDropdown = dropdowns[i];

      if (openDropdown.classList.contains('show')) {
        openDropdown.classList.remove('show');
      }
    }
  }
}


