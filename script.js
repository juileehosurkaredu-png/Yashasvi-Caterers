// MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

menuToggle.addEventListener("click", function () {
  const isOpen = navigation.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll(".nav a").forEach(function (link) {
  link.addEventListener("click", function () {
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});


// COMPLETE YASHASVI MENU

const menuData = {
  veg: {
    title: "The Vegetarian Table",

    categories: [
      {
        name: "Starters / Snacks",
        dishes: [
          "Paneer Pakoda",
          "Cheese Ball",
          "Veg Pattise",
          "Veg Cutlet",
          "Hara Bhara Kabab",
          "Veg Fingers",
          "Cheese Corn Pattise",
          "Kothimbir Vadi",
          "Allu Vadi",
          "Mutter Pattise",
          "Mini Batata Vada",
          "Mix Dal Pakoda",
          "Mix Bhaji",
        ],
      },

      {
        name: "Special Veg",
        dishes: [
          "Paneer Passanda",
          "Veg Handi",
          "Veg Kolhapuri",
          "Mushroom Masala",
          "Cheese Paneer Masala",
          "Paneer Masala",
          "Mutter Paneer Masala",
          "Palak Paneer",
          "Punjabi Chole",
          "Dum Aloo",
          "Paneer Tikka Masala",
          "Malai Kofta",
          "Bengan Bharta",
        ],
      },

      {
        name: "Economy Veg",
        dishes: [
          "Vatana Gravy",
          "Matki Gravy",
          "Chauli Gravy",
          "Moong Gravy",
          "Chana Gravy",
          "Gobi Mutter Aloo Gravy",
          "Safed Vatana Gravy",
          "Akkha Masoor",
          "Chole",
          "Gatte ki Sabzi",
          "Aloo Bengan Gravy",
          "Mix Veg Gravy",
          "Green Peas Gravy",
        ],
      },

      {
        name: "Seasonal Veg",
        dishes: [
          "Aloo Sabji Dry",
          "Kobi Dal",
          "Aloo Gobi",
          "Gobi Mutter Aloo",
          "Shimla Aloo",
          "Aloo Bhendi",
          "Aloo Kobi",
          "Stuffed Bengan",
          "Dalimbi",
          "Aloo Mutter",
          "Bhendi Masala",
          "Aloo Methi",
          "Aloo Palak",
        ],
      },

      {
        name: "Dal",
        dishes: [
          "Dal Fry",
          "Dal Tadka",
          "Dal Makhani",
          "Panchratna Dal",
          "Plain Dal (Varan)",
          "Dal Palak",
          "Mix Dal",
          "Jeera Dal",
          "Butter Fry Dal",
          "Lehsun Jeera Dal",
          "Aambat Dal",
          "Tikkha Dal",
          "Godi Dal",
        ],
      },

      {
        name: "Rice",
        dishes: [
          "Steam Rice",
          "Jeera Rice",
          "Green Peas Pulav",
          "Corn Peas Pulav",
          "Veg Pulav",
          "Masala Veg Pulav",
          "Masala Bhaat",
          "Lemon Rice",
          "Chitranna Rice",
          "Soyabean Pulav",
          "Jeera Peas Pulav",
          "Dal Khichdi",
          "Palak Khichdi",
        ],
      },

      {
        name: "Special Rice",
        dishes: [
          "Veg Dum Biryani",
          "Paneer Dum Biryani",
          "Mushroom Paneer Biryani",
          "Soyabean Dum Biryani",
          "Paneer Pulav",
        ],
      },

      {
        name: "Bread (Roti)",
        dishes: [
          "Puri",
          "Phulka",
          "Paratha",
          "Chapati",
          "Bhakri",
          "Tandoor Roti",
          "Butter Naan",
          "Roomali Roti",
        ],
      },

      {
        name: "Salad",
        dishes: [
          "Fresh Mint Mix Salad",
          "Green Salad",
          "Bundi Raita",
          "Veg Raita",
          "Pomogranate Raita",
        ],
      },

      {
        name: "Sweets",
        dishes: [
          "Gulab Jamun",
          "Gaajar Halwa",
          "Jalebi Rabdi",
          "Basundi",
          "Kala Jamun",
          "Angoor Basundi",
          "Rava Kesari",
          "Shrikhand",
        ],
      },
    ],
  },

  nonveg: {
    title: "The Non-Vegetarian Table",

    categories: [
      {
        name: "Starters",
        dishes: [
          "Chicken Tawa Fry",
          "Chicken Peri Peri",
          "Chicken Lal Murg",
          "Chicken Kheema Pattise",
          "Chicken Drumstick Fry",
          "Chicken Koliwada",
          "Chicken Fingers",
          "Chicken Popcorn",
          "Egg Patakha",
          "Chicken Cheese Balls",
          "Chicken Pakoda",
          "Fiery Coriander Chicken",
        ],
      },

      {
        name: "Kebab",
        dishes: [
          "Chicken Tikka Kebab",
          "Chicken Kheema Kebab",
          "Chicken Reshmi Kebab",
          "Chicken Malai Tikka",
          "Chicken Seekh Kebab",
          "Chicken Hariyali Kebab",
          "Chicken Dilkhush Kebab",
        ],
      },

      {
        name: "Main Course",
        dishes: [
          "Chicken Hyderabadi",
          "Chicken Tikka Masala",
          "Chicken Masala",
          "Chicken Handi",
          "Butter Chicken",
          "Chicken Lahori",
          "Chicken Saagwala",
          "Chicken Bhuna",
          "Agri Chicken Masala",
          "Chicken Malwani",
          "Chicken Sukkha",
          "Mutton Kheema",
          "Chicken Kheema",
          "Fish Curry",
          "Prawns Curry",
        ],
      },

      {
        name: "Biryani (Special)",
        dishes: [
          "Chicken Dum Biryani",
          "Mutton Dum Biryani",
          "Chicken Tikka Biryani",
          "Chicken Hyderabadi Biryani",
          "Chicken Boneless Biryani",
          "Chicken Afghani Biryani",
          "Chicken Seekh Kebab Biryani",
          "Prawns Biryani",
          "Chicken Fry Biryani",
          "Fish Biryani",
          "Mutton Kheema Biryani",
          "Chicken Lucknowi Biryani",
          "Tandoori Chicken Biryani",
          "Kolkata Chicken Biryani",
        ],
      },

      {
        name: "Rice",
        dishes: [
          "Steam Rice",
          "Jeera Rice",
          "Egg Biryani",
          "Prawns Pulav",
          "Yakhni Chicken Pulav",
          "Chicken Meatball Pulav",
        ],
      },

      {
        name: "Bread (Roti)",
        dishes: [
          "Puri",
          "Phulka",
          "Paratha",
          "Chapati",
          "Bhakri",
          "Tandoor Roti",
          "Butter Naan",
          "Kori Roti",
          "Roomali Roti",
        ],
      },

      {
        name: "Salad",
        dishes: [
          "Fresh Mint Mix Salad",
          "Green Salad",
          "Bundi Raita",
          "Veg Raita",
          "Pomogranate Raita",
        ],
      },

      {
        name: "Sweets",
        dishes: [
          "Gulab Jamun",
          "Gaajar Halwa",
          "Jalebi Rabdi",
          "Sitafal Basundi",
          "Kala Jamun",
          "Angoor Basundi",
          "Rasmalai",
          "Shahi Tukda",
          "Rasgulla",
        ],
      },
    ],
  },
};


// MENU ELEMENTS


const menuTabs = document.querySelectorAll(".menu-tab");
const menuTitle = document.getElementById("menu-title");
const categoryNav = document.getElementById("category-nav");
const menuList = document.getElementById("menu-list");
const dishSearch = document.getElementById("dish-search");

let currentMenu = "veg";
let currentCategory = "all";


// DISPLAY CATEGORY BUTTONS

function displayCategories() {
  categoryNav.innerHTML = "";

  const categories = menuData[currentMenu].categories;

  const allButton = document.createElement("button");

  allButton.className = "category-chip";
  allButton.textContent = "ALL CATEGORIES";

  if (currentCategory === "all") {
    allButton.classList.add("active");
  }

  allButton.addEventListener("click", function () {
    currentCategory = "all";
    displayCategories();
    displayDishes();
  });

  categoryNav.appendChild(allButton);

  categories.forEach(function (category, index) {
    const button = document.createElement("button");

    button.className = "category-chip";
    button.textContent = category.name;

    if (currentCategory === index) {
      button.classList.add("active");
    }

    button.addEventListener("click", function () {
      currentCategory = index;

      displayCategories();
      displayDishes();
    });

    categoryNav.appendChild(button);
  });
}


// DISPLAY DISHES


function displayDishes() {
  menuList.innerHTML = "";

  const categories = menuData[currentMenu].categories;

  const searchTerm = dishSearch.value.toLowerCase().trim();

  let visibleCategories = categories.map(function (category, index) {
    return {
      category: category,
      index: index,
    };
  });

  if (currentCategory !== "all") {
    visibleCategories = visibleCategories.filter(function (item) {
      return item.index === currentCategory;
    });
  }

  let resultCount = 0;

  visibleCategories.forEach(function (item) {
    const category = item.category;

    const matchingDishes = category.dishes.filter(function (dish) {
      return dish.toLowerCase().includes(searchTerm);
    });

    if (matchingDishes.length === 0) {
      return;
    }

    resultCount++;

    const article = document.createElement("article");

    article.className = "menu-category";
    article.id = "category-" + item.index;

    const heading = document.createElement("h4");

    const categoryNumber = String(item.index + 1).padStart(2, "0");

    heading.textContent = category.name + " ";

    const number = document.createElement("span");
    number.textContent = categoryNumber;

    heading.appendChild(number);

    const list = document.createElement("ul");
    list.className = "dish-list";

    matchingDishes.forEach(function (dish) {
      const listItem = document.createElement("li");

      listItem.textContent = dish;

      list.appendChild(listItem);
    });

    article.appendChild(heading);
    article.appendChild(list);

    menuList.appendChild(article);
  });

  if (resultCount === 0) {
    const message = document.createElement("p");

    message.className = "empty-message";
    message.textContent = "No dishes found. Try another search.";

    menuList.appendChild(message);
  }
}

// ==========================================
// VEG / NON-VEG SWITCHING
// ==========================================

menuTabs.forEach(function (tab) {
  tab.addEventListener("click", function () {
    menuTabs.forEach(function (button) {
      button.classList.remove("active");
    });

    tab.classList.add("active");

    currentMenu = tab.dataset.menu;
    currentCategory = "all";

    menuTitle.textContent = menuData[currentMenu].title;

    dishSearch.value = "";

    displayCategories();
    displayDishes();
  });
});

// ==========================================
// SEARCH DISHES
// ==========================================

dishSearch.addEventListener("input", function () {
  currentCategory = "all";

  displayCategories();
  displayDishes();
});

// ==========================================
// LOAD MENU WHEN PAGE OPENS
// ==========================================

displayCategories();
displayDishes();

// ==========================================
// ACTIVE NAVIGATION WHILE SCROLLING
// ==========================================

const pageSections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav a");

const sectionObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        navLinks.forEach(function (link) {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + entry.target.id,
          );
        });
      }
    });
  },
  {
    rootMargin: "-35% 0px -55% 0px",
  },
);

pageSections.forEach(function (section) {
  sectionObserver.observe(section);
});
