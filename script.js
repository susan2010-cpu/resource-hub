// Step 4.1: Store your resource data in an array of objects
const resources = [
    { title: 'Learn HTML in 10 Minutes', type: 'video', link: 'https://youtu.be/MDLn5-zSQQI?si=PqM2BpKpckRVROJw', description: 'A quick video for beginners.' },
    { title: 'The Ultimate Guide to CSS', type: 'article', link: 'https://www.joshwcomeau.com/css/', description: 'A comprehensive article on CSS.' },
    { title: 'Practice JavaScript Challenges', type: 'practice', link: 'https://www.geeksforgeeks.org/ ', description: 'Interactive coding challenges.' },
    { title: 'Flexbox Froggy Game', type: 'practice', link: 'https://youtu.be/8qI9f5R-2Ok?si=znRwvejj5az_rSH7', description: 'A fun game to learn CSS Flexbox.' },
    { title: 'CSS Grid Crash Course', type: 'video', link: 'https://youtu.be/rg7Fvvl3taU?si=mQvQUthZl6U76dJq', description: 'Learn CSS Grid with this video.' }
];

// Step 4.2: Get the container for the resources
const resourceList = document.getElementById('resource-list');
const filterButtons = document.querySelectorAll('.filters button');

// Function to display resources based on filter type
function displayResources(filterType) {
    resourceList.innerHTML = ''; // Clear the current resources

    const filteredResources = resources.filter(resource => {
        if (filterType === 'all') {
            return true; // Show all resources
        } else {
            return resource.type === filterType; // Show only the filtered type
        }
    });

    filteredResources.forEach(resource => {
        const item = document.createElement('div');
        item.classList.add('resource-item');
        item.innerHTML = `
            <h3>${resource.title}</h3>
            <p><strong>Type:</strong> ${resource.type}</p>
            <p>${resource.description}</p>
            <a href="${resource.link}" target="_blank">Access Resource</a>
        `;
        resourceList.appendChild(item);
    });
}

// Step 4.3: Add event listeners to the filter buttons
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filterType = button.getAttribute('data-filter');
        displayResources(filterType);
    });
});

// Step 4.4: Display all resources on initial page load
displayResources('all');