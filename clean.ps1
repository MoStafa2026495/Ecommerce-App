# Stop all Node.js processes
Get-Process -Name "node" -ErrorAction SilentlyContinue | Stop-Process -Force

# Remove node_modules and package-lock.json
Remove-Item -Recurse -Force -ErrorAction SilentlyContinue node_modules
Remove-Item -Force -ErrorAction SilentlyContinue package-lock.json

# Clear npm cache
npm cache clean --force

# Install dependencies
npm install

# Start the development server
npm run dev
