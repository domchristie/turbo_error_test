# Turbo Error Renderer Bug

Demonstration of the Turbo bug detailed in https://github.com/hotwired/turbo/issues/1190 and https://github.com/turbolinks/turbolinks/issues/179

This app contains just two pages: `application#index` and `application#error` (which returns a 404 response). After visiting the error page, `application.js` is re-executed, and in this case, resulting in event listeners being added multiple times.

`application.js` includes the following:

```js
import '@hotwired/turbo'
console.log('Executing application.js')
window.addEventListener('turbo:load', () => {
  console.log('turbo:load')
})
```

and is loaded in the traditional way i.e. not as `type="module"`:

```html
<script src="/assets/application-HASH.js" data-turbo-track="reload" defer></script>
```

This bug is not observed when using `type="module"`.

## Steps to Reproduce

1. Clone and install the application:
   ```
   git clone https://github.com/domchristie/turbo_error_test.git
   cd turbo_error_test
   bundle
   yarn
   ```
2. Start the server:
   ```
   bin/dev
   ```
3. Open the app at http://localhost:3000/
4. Open dev tools to see the logged messages
5. Click on the link to the error page
6. Navigate back to root
