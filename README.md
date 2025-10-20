# Setting up project
--- ng new angularjs-project
--- npm install -D tailwindcss@3 postcss autoprefixer
--- npx tailwindcss init
--- ng serve
--- npm run start

--- components/ → small reusable UI (buttons, navbar, footer)
--- pages/ → major views (Home, About, Contact)
--- services/ → logic for APIs or data handling
--- models/ → TypeScript interfaces or classes

--- ng generate component components/navbar

--- define routing in main.ts(bootstrap) and include standalone:true and  imports: [RouterLink, RouterLinkActive], in every component.ts 
