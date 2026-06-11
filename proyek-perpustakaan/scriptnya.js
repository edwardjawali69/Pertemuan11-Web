class Search {
    constructor(data) {
        this.data = data;
    }

    equal(text, keyword) {
        return text.toLowerCase().indexOf(keyword.toLowerCase()) == -1;
    }

    byFilter(filterType, keyword, yearKeyword) {
        for (let i = 0; i < this.data.length; i++) {
            let book = this.data[i];
            let isHide = false;

            if (filterType === "title") {
                let title = book.querySelector(".title").innerText;
                isHide = this.equal(title, keyword);
            } 
            else if (filterType === "author") {
                let author = book.querySelector(".author").innerText;
                isHide = this.equal(author, keyword);
            } 
            else if (filterType === "publisher") {
                let publisher = book.querySelector(".publisher").innerText;
                isHide = this.equal(publisher, keyword);
            } 
            else if (filterType === "title_year") {
                let title = book.querySelector(".title").innerText;
                let year = book.querySelector(".year").innerText;
                
                let titleNotMatch = this.equal(title, keyword);
                let yearNotMatch = year.trim() !== yearKeyword.trim();
                
                if (yearKeyword.trim() === "") {
                    isHide = titleNotMatch;
                } else {
                    isHide = titleNotMatch || yearNotMatch;
                }
            }

        
            if (isHide) {
                this.data[i].style.display = "none";
            } else {
                this.data[i].style.display = "";
            }
        }
    }
}

let keyword = document.querySelector("#keyword");
let yearInput = document.querySelector("#year_input");
let radioButtons = document.querySelectorAll("input[name='filter']");

function searching() {
    let books = document.querySelectorAll(".book");
    let search = new Search(books);
    
    let activeFilter = document.querySelector("input[name='filter']:checked").value;
    
    search.byFilter(activeFilter, keyword.value, yearInput.value);
}


keyword.addEventListener("keyup", searching);
yearInput.addEventListener("keyup", searching);

radioButtons.forEach(radio => {
    radio.addEventListener("change", searching);
});
