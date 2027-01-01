type TSpring = ReturnType<typeof createSpring>;

// Spring simulation
const STIFFNESS = 400;
const DAMPING = 15;
const MS_PER_SECOND = 1000;
const MAX_FRAME_SECONDS = 0.032;
const STEPS_PER_SECOND = 240;
const REST_DISTANCE = 0.01;
const REST_SPEED = 0.1;

export function createSpring(property: string) {
	return { property, position: 0, velocity: 0, target: 0 };
}

export function advanceSpring(spring: TSpring, steps: number, step: number) {
	for (let index = 0; index < steps; index++) {
		let force = STIFFNESS * (spring.target - spring.position) - DAMPING * spring.velocity;
		spring.velocity += force * step;
		spring.position += spring.velocity * step;
	}

	let isAtRest =
		Math.abs(spring.position - spring.target) < REST_DISTANCE &&
		Math.abs(spring.velocity) < REST_SPEED;
	if (isAtRest) {
		spring.position = spring.target;
		spring.velocity = 0;
	}
	return isAtRest;
}

export function springStep(milliseconds: number) {
	let elapsed = Math.min(MAX_FRAME_SECONDS, Math.max(0, milliseconds) / MS_PER_SECOND);
	let steps = Math.max(1, Math.ceil(elapsed * STEPS_PER_SECOND));
	return { steps, step: elapsed / steps };
}
