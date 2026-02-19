# Acheron Portfolio Theme (Honkai: Star Rail)

This is a portfolio website template inspired by the character Acheron from Honkai: Star Rail.

## Features
- **Acheron Aesthetic**: Deep purple/black/crimson color palette.
- **Dynamic Background**: Floating particle effects simulating red spider lily petals.
- **Glassmorphism**: Modern UI elements with blur effects.
- **Responsive Layout**: Works on desktop and mobile.
- **Live Clock**: Displays current date and time.

## Customization

### 1. Character Image
The current hero image is a placeholder. To use your own image:
1.  Find a high-quality vertical image of Acheron (preferably with a transparent background or a dark background that blends well).
2.  Save it to the project folder (e.g., `acheron.png`).
3.  Open `index.html` and locate line ~56:
    ```html
    <img src="https://images.alphacoders.com/135/1354366.jpeg" alt="Acheron Character" class="character-img">
    ```
4.  Change the `src` attribute to your file path:
    ```html
    <img src="acheron.png" alt="Acheron Character" class="character-img">
    ```

### 2. Text Content
You can edit the `index.html` file to update:
-   **Hero Title**: currently "Galaxy Ranger."
-   **Description**: currently Acheron's lore.
-   **Social Links**: Instagram, Art credit, etc.

### 3. Colors
All colors are defined as variables in `style.css` at the top:
```css
:root {
    --primary-bg: #0f0518;
    --accent-red: #cf0033;
    /* ... */
}
```
Change these values to adjust the theme.

## Viewing the Site
Simply open `index.html` in your web browser.
