const { WorkspacePage } = require("@chatcut/ui/workspace-page");
const React = require("react");

exports.inject = ["slots"];
exports.apply = function apply(ctx) {
  ctx.slots.inject("workspace.panels", () =>
    ctx.slots.register(
      { id: "workspace", label: "My workspace", name: "workspace.panels" },
      () =>
        React.createElement(
          WorkspacePage,
          { title: "My workspace" },
          "Your plugin content",
        ),
    ),
  );
};
