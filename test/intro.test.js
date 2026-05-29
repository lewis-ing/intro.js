/**
 * @jest-environment jsdom
 */

const fs = require('fs');
const path = require('path');

describe('IntroJs', () => {
  let introJs;

  beforeEach(() => {
    // Reset DOM
    document.body.innerHTML = '';
    
    // Load intro.js script
    const scriptContent = fs.readFileSync(
      path.join(__dirname, '..', 'intro.js'),
      'utf8'
    );
    
    // Clear any cached module
    delete global.introJs;
    
    // Execute the script in global context
    const script = new Function(scriptContent);
    script();
    
    introJs = global.introJs;
  });

  describe('Module Loading', () => {
    test('should expose introJs function globally', () => {
      expect(typeof introJs).toBe('function');
    });

    test('should have a version property', () => {
      expect(introJs.version).toBe('0.7.0');
    });
  });

  describe('IntroJs Instance Creation', () => {
    test('should create an instance when called without arguments', () => {
      const instance = introJs();
      expect(instance).toBeDefined();
      expect(instance._targetElement).toBe(document.body);
    });

    test('should create an instance when called with a DOM element', () => {
      const targetDiv = document.createElement('div');
      targetDiv.id = 'test-target';
      document.body.appendChild(targetDiv);
      
      const instance = introJs(targetDiv);
      expect(instance._targetElement).toBe(targetDiv);
    });

    test('should create an instance when called with a CSS selector', () => {
      const targetDiv = document.createElement('div');
      targetDiv.id = 'test-target';
      document.body.appendChild(targetDiv);
      
      const instance = introJs('#test-target');
      expect(instance._targetElement).toBe(targetDiv);
    });

    test('should throw error for invalid CSS selector', () => {
      expect(() => {
        introJs('#non-existent-element');
      }).toThrow('There is no element with given selector.');
    });
  });

  describe('Default Options', () => {
    test('should have correct default option values', () => {
      const instance = introJs();
      
      expect(instance._options.nextLabel).toBe('Next &rarr;');
      expect(instance._options.prevLabel).toBe('&larr; Back');
      expect(instance._options.skipLabel).toBe('Skip');
      expect(instance._options.doneLabel).toBe('Done');
      expect(instance._options.tooltipPosition).toBe('bottom');
      expect(instance._options.tooltipClass).toBe('');
      expect(instance._options.exitOnEsc).toBe(true);
      expect(instance._options.exitOnOverlayClick).toBe(true);
      expect(instance._options.showStepNumbers).toBe(true);
      expect(instance._options.keyboardNavigation).toBe(true);
      expect(instance._options.showButtons).toBe(true);
      expect(instance._options.showBullets).toBe(true);
      expect(instance._options.scrollToElement).toBe(true);
    });
  });

  describe('setOption', () => {
    test('should set a single option', () => {
      const instance = introJs();
      instance.setOption('nextLabel', 'Continue');
      
      expect(instance._options.nextLabel).toBe('Continue');
    });

    test('should return the instance for chaining', () => {
      const instance = introJs();
      const result = instance.setOption('nextLabel', 'Continue');
      
      expect(result).toBe(instance);
    });

    test('should allow setting multiple options via chaining', () => {
      const instance = introJs();
      instance
        .setOption('nextLabel', 'Continue')
        .setOption('prevLabel', 'Previous')
        .setOption('skipLabel', 'Exit');
      
      expect(instance._options.nextLabel).toBe('Continue');
      expect(instance._options.prevLabel).toBe('Previous');
      expect(instance._options.skipLabel).toBe('Exit');
    });
  });

  describe('setOptions', () => {
    test('should set multiple options at once', () => {
      const instance = introJs();
      instance.setOptions({
        nextLabel: 'Forward',
        prevLabel: 'Backward',
        showBullets: false
      });
      
      expect(instance._options.nextLabel).toBe('Forward');
      expect(instance._options.prevLabel).toBe('Backward');
      expect(instance._options.showBullets).toBe(false);
    });

    test('should preserve existing options not in the object', () => {
      const instance = introJs();
      instance.setOptions({
        nextLabel: 'Forward'
      });
      
      expect(instance._options.nextLabel).toBe('Forward');
      expect(instance._options.skipLabel).toBe('Skip');
      expect(instance._options.exitOnEsc).toBe(true);
    });

    test('should return the instance for chaining', () => {
      const instance = introJs();
      const result = instance.setOptions({ nextLabel: 'Next' });
      
      expect(result).toBe(instance);
    });
  });

  describe('Callback Registration', () => {
    test('onchange should accept a function callback', () => {
      const instance = introJs();
      const callback = jest.fn();
      
      const result = instance.onchange(callback);
      
      expect(instance._introChangeCallback).toBe(callback);
      expect(result).toBe(instance);
    });

    test('onchange should throw error for non-function argument', () => {
      const instance = introJs();
      
      expect(() => {
        instance.onchange('not a function');
      }).toThrow('Provided callback for onchange was not a function.');
    });

    test('onbeforechange should accept a function callback', () => {
      const instance = introJs();
      const callback = jest.fn();
      
      const result = instance.onbeforechange(callback);
      
      expect(instance._introBeforeChangeCallback).toBe(callback);
      expect(result).toBe(instance);
    });

    test('onbeforechange should throw error for non-function argument', () => {
      const instance = introJs();
      
      expect(() => {
        instance.onbeforechange('not a function');
      }).toThrow('Provided callback for onbeforechange was not a function');
    });

    test('onafterchange should accept a function callback', () => {
      const instance = introJs();
      const callback = jest.fn();
      
      const result = instance.onafterchange(callback);
      
      expect(instance._introAfterChangeCallback).toBe(callback);
      expect(result).toBe(instance);
    });

    test('onafterchange should throw error for non-function argument', () => {
      const instance = introJs();
      
      expect(() => {
        instance.onafterchange('not a function');
      }).toThrow('Provided callback for onafterchange was not a function');
    });

    test('oncomplete should accept a function callback', () => {
      const instance = introJs();
      const callback = jest.fn();
      
      const result = instance.oncomplete(callback);
      
      expect(instance._introCompleteCallback).toBe(callback);
      expect(result).toBe(instance);
    });

    test('oncomplete should throw error for non-function argument', () => {
      const instance = introJs();
      
      expect(() => {
        instance.oncomplete('not a function');
      }).toThrow('Provided callback for oncomplete was not a function.');
    });

    test('onexit should accept a function callback', () => {
      const instance = introJs();
      const callback = jest.fn();
      
      const result = instance.onexit(callback);
      
      expect(instance._introExitCallback).toBe(callback);
      expect(result).toBe(instance);
    });

    test('onexit should throw error for non-function argument', () => {
      const instance = introJs();
      
      expect(() => {
        instance.onexit('not a function');
      }).toThrow('Provided callback for onexit was not a function.');
    });
  });

  describe('clone', () => {
    test('should create a new IntroJs instance', () => {
      const original = introJs();
      const cloned = original.clone();
      
      expect(cloned).toBeDefined();
      expect(cloned).not.toBe(original);
    });
  });

  describe('Method Chaining', () => {
    test('should support chaining multiple methods', () => {
      const changeCallback = jest.fn();
      const exitCallback = jest.fn();
      
      const instance = introJs()
        .setOption('nextLabel', 'Next Step')
        .setOptions({ showBullets: false, showButtons: true })
        .onchange(changeCallback)
        .onexit(exitCallback);
      
      expect(instance._options.nextLabel).toBe('Next Step');
      expect(instance._options.showBullets).toBe(false);
      expect(instance._options.showButtons).toBe(true);
      expect(instance._introChangeCallback).toBe(changeCallback);
      expect(instance._introExitCallback).toBe(exitCallback);
    });
  });
});
