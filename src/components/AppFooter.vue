<template>
  <footer class="bg-card border-t border-border mt-24">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 class="text-lg font-medium mb-4">Portfolio×Brief</h3>
          <p class="text-sm text-muted-foreground">Not a store. A portfolio-to-collaboration platform.</p>
        </div>

        <div>
          <h4 class="text-sm font-medium mb-4">Platform</h4>
          <div class="space-y-2">
            <RouterLink to="/discover" class="block text-sm text-muted-foreground hover:text-foreground">Discover Designs</RouterLink>
            <RouterLink to="/for-designers" class="block text-sm text-muted-foreground hover:text-foreground">For Designers</RouterLink>
            <RouterLink to="/for-companies" class="block text-sm text-muted-foreground hover:text-foreground">For Companies</RouterLink>
          </div>
        </div>

        <div>
          <h4 class="text-sm font-medium mb-4">Company</h4>
          <div class="space-y-2">
            <a href="#" class="block text-sm text-muted-foreground hover:text-foreground">About</a>
            <a href="#" class="block text-sm text-muted-foreground hover:text-foreground">Contact</a>
          </div>
        </div>

        <div>
          <h4 class="text-sm font-medium mb-4">Legal</h4>
          <div class="space-y-2">
            <a href="#" class="block text-sm text-muted-foreground hover:text-foreground">Terms</a>
            <a href="#" class="block text-sm text-muted-foreground hover:text-foreground">Privacy</a>
          </div>
        </div>
      </div>

      <div class="mt-12 pt-8 border-t border-border">
        <p class="text-sm text-muted-foreground text-center">© 2026 Portfolio×Brief. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>
