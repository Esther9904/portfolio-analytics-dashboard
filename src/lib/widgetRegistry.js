function PlaceholderWidget({ config }) {
    return <div>Placeholder widget - config: {JSON.stringify(config)}</div>
}

export const widgetRegistry = {
    "nav-chart": PlaceholderWidget
}