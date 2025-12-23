// ======================================================
// 1) MENU DATA
// Each object is one menu item (food)
// ======================================================
const menu = [
  {
    id: 1, // Unique ID for the item
    title: "Tteokbokki", // Food name
    category: "Korea", // Category used for filtering
    price: 10.99, // Price number
    img: "https://twoplaidaprons.com/wp-content/uploads/2020/09/tteokbokki-top-down-view-of-tteokbokki-in-a-bowl-500x500.jpg", // Image URL
    desc: "Spicy rice cakes, serving with fish cake.", // Description
  },
  {
    id: 2,
    title: "Chicken Ramen",
    category: "Japan",
    price: 7.99,
    img: "https://www.forkknifeswoon.com/wp-content/uploads/2014/10/simple-homemade-chicken-ramen-fork-knife-swoon-01.jpg",
    desc: "Chicken noodle soup, serving with vegetables such as soy bean, green onion. In an optional you can ask for egg.",
  },
  {
    id: 3,
    title: "Bibimbap",
    category: "Korea",
    price: 8.99,
    img: "https://dwellbymichelle.com/wp-content/uploads/2020/05/DWELL-bibimbap.jpg",
    desc: "Boiling vegetables, serving with special hot sauce",
  },
  {
    id: 4,
    title: "Dan Dan Mian",
    category: "China",
    price: 5.99,
    img: "https://assets.tmecosys.com/image/upload/t_web_rdp_recipe_584x480/img/recipe/ras/Assets/3E4C2DED-D0F9-45CD-B476-8BA54E533AD9/Derivates/d17260c9-bc36-4fb0-bbf1-3b4b8427be74.jpg",
    desc: "Dan dan noodle, serving with green onion",
  },
  {
    id: 5,
    title: "Yangzhou Fried Rice",
    category: "China",
    price: 12.99,
    img: "https://salu-salo.com/wp-content/uploads/2013/02/Yangzhou-Fried-Rice1.jpg",
    desc: "Yangzhou style fried rice, serving with bean and pickles",
  },
  {
    id: 6,
    title: "Onigiri",
    category: "Japan",
    price: 9.99,
    img: "https://www.manusmenu.com/wp-content/uploads/2017/08/Onigiri-3-1-of-1.jpg",
    desc: "Rice Sandwich, serving with soy sauce",
  },
  {
    id: 7,
    title: "Jajangmyeon",
    category: "Korea",
    price: 15.99,
    img: "https://www.curiouscuisiniere.com/wp-content/uploads/2020/04/Jajangmyeon-Korean-Noodles-in-Black-Bean-Sauce5.1200H-720x540.jpg",
    desc: "Black bean sauce noodle, serving with green onion",
  },
  {
    id: 8,
    title: "Ma Yi Shang Shu",
    category: "China",
    price: 12.99,
    img: "https://assets.tmecosys.com/image/upload/t_web767x639/img/recipe/ras/Assets/F688C2F6-86EC-46C4-B9C7-A6BA01DF7437/Derivates/32E3E72A-F786-406D-AF7F-B30980A9AC6C.jpg",
    desc: "Hot pepper sauce noodle, serving with soy bean and onion",
  },
  {
    id: 9,
    title: "Doroyaki",
    category: "Japan",
    price: 3.99,
    img: "https://www.justonecookbook.com/wp-content/uploads/2011/10/Dorayaki-New-500x400.jpg",
    desc: "Red bean paste dessert, serving with honey.",
  },
];

// ======================================================
// 2) GET ELEMENTS FROM HTML
// We will "print" buttons and items into these containers
// ======================================================
const btnContainer = document.getElementById("btnContainer");
const menuSection = document.getElementById("menuSection");

// ======================================================
// 3) SHOW MENU ITEMS ON SCREEN
// items = the array we want to display (all items or filtered)
// ======================================================
function displayMenuItems(items) {
  // We convert each item object into HTML using map()
  const html = items
    .map((item) => {
      return `
        <article class="menu-items">
          <!-- Food image -->
          <img class="photo" src="${item.img}" alt="${item.title}" />

          <!-- Right side info -->
          <div class="menu-info">
            <!-- Title + Price row -->
            <header class="menu-title">
              <h4>${item.title}</h4>
              <!-- toFixed(2) keeps 2 decimals (example: 7.90) -->
              <h4>$${item.price.toFixed(2)}</h4>
            </header>

            <!-- Description text -->
            <p class="menu-text">${item.desc}</p>

            <!-- Badge shows which country this item belongs to -->
            <span class="badge text-bg-dark">${item.category}</span>
          </div>
        </article>
      `;
    })
    .join(""); // join() combines all HTML strings into one big string

  // Put the final HTML inside the menu section
  menuSection.innerHTML = html;
}

// ======================================================
// 4) CREATE CATEGORY BUTTONS
// We build buttons automatically based on categories in the data
// ======================================================
function createCategoryButtons() {
  // Get only the category values (example: ["Korea", "Japan", "Korea"...])
  const categories = menu.map((item) => item.category);

  // new Set(categories) removes duplicates
  // Then we add "All" at the beginning
  const uniqueCategories = ["All", ...new Set(categories)];

  // Turn each category into a Bootstrap button
  const buttonsHtml = uniqueCategories
    .map((cat) => {
      return `
        <button
          type="button"
          class="btn btn-outline-dark btn-sm"
          data-category="${cat}"
        >
          ${cat}
        </button>
      `;
    })
    .join("");

  // Show buttons in the page
  btnContainer.innerHTML = buttonsHtml;

  // Select all buttons we just created
  const buttons = btnContainer.querySelectorAll("button");

  // Add click events to each button
  buttons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      // Read the category name from data-category=""
      const selectedCategory = e.currentTarget.dataset.category;

      // If "All" is clicked, show the full menu
      if (selectedCategory === "All") {
        displayMenuItems(menu);
        return;
      }

      // Otherwise, show only items with the selected category
      const filteredItems = menu.filter(
        (item) => item.category === selectedCategory
      );

      // Display filtered items
      displayMenuItems(filteredItems);
    });
  });
}

// ======================================================
// 5) START THE APP (RUN WHEN PAGE LOADS)
// ======================================================

// First show all menu items
displayMenuItems(menu);

// Then create filter buttons
createCategoryButtons();


