!{
  final List<Tab> tabs = List.of(
    Tab.of("Outline")
      .withPanel(@`
        @template.panel(
          page = page
        )
      `)
      .withPanelAttrs(Map.of("class", "mt-6")),
    Tab.of(@`
      <span>Other</span>
      <span class="badge">2</span>
    `)
      .withPanel(emptyPanel)
  );
}
