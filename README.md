# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project
npx sv create my-app
```

To recreate this project with the same configuration:

```sh
# recreate this project
bun x sv@1.7.1 create --template minimal --no-types --install bun mattman-trivia
```

## Adding features

Add features to your project with `sv add`:

```sh
npx sv add
```

For example, to add Tailwind CSS:

```sh
npx sv add tailwindcss
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

## Deploying to Prod

# Server Already Running

If already running the server and an update is needed, run the following to identify the PID.

```sh
ps -ef | grep bun
```

Once you kave the PID, run the following,

```sh
bun run --bun build; kill -9 <PID>; nohup bun ./build/ </dev/null 1>/dev/null 2>/dev/null &
```

This will build the new version, kill the old process, and start the server in the background, inputting null for stdin (shouldn't get used), and sending both the stdout and stderr to null to avoid taking up space. This is not recommended for dev builds as it will remove logging for console.log and console.error.

# Server Not Yet Running

If the server is not yet running, a simpler command to run it is,

```sh
bun run --bun build; nohup bun ./build/ </dev/null 1>/dev/null 2>/dev/null &
```

This will build the server and then run the server in the background, inputting null for stdin (shouldn't get used), and sending both the stdout and stderr to null to avoid taking up space. This is not recommended for dev builds as it will remove logging for console.log and console.error.