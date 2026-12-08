declare module "newrelic" {
  type Agent = {
    collector?: {
      isConnected?: () => boolean
    }
    once: (event: "started" | "errored", listener: () => void) => void
    removeListener: (event: "started" | "errored", listener: () => void) => void
  }

  const newrelic: {
    agent?: Agent
  }

  export default newrelic
  export const agent: Agent | undefined
}
