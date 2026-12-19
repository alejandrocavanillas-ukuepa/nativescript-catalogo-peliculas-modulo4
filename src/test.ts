import { Frame } from '@nativescript/core';
import { runTestApp } from '@nativescript/unit-test-runner';

declare let require: any;

// Evita que Frame.topmost() sea undefined en NativeScript 9.1
const frame = new Frame();
(Frame as any)._stack.push(frame);

runTestApp({
	runTests: () => {
		const tests = require.context('./tests', true, /\.spec\.ts$/);
		tests.keys().map(tests);
	},
});