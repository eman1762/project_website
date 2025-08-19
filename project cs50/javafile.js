
    const pizza = document.getElementById("pizza");
    const salad = document.getElementById("salad");
    const noodle = document.getElementById("noddle"); 

    const sections = [pizza, salad, noodle];

    function showSection(section) {
        sections.forEach(sec => sec.style.display = "none"); 
        section.style.display = ""; 
    }

    document.querySelector('input[value="Pizza"]').addEventListener("click", function() {
        showSection(pizza);
    });

    document.querySelector('input[value="Salad"]').addEventListener("click", function() {
        showSection(salad);
    });

    document.querySelector('input[value="Noodle"]').addEventListener("click", function() {
        showSection(noodle);
    });

    
    showSection(pizza);

