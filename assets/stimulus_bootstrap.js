import { startStimulusApp } from '@symfony/reprise/stimulus';

// Registers the controllers of controllers.json (Symfony UX) and of assets/controllers/
// (see the `stimulus` option of the Reprise plugin in vite.config.js)
startStimulusApp();
// const app = startStimulusApp();
// register any custom, 3rd party controllers here
// app.register('some_controller_name', SomeImportedController);
