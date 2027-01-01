export type ScopedTaskCommand<Command> = Command extends {
    command: "create";
} ? never : Command;
