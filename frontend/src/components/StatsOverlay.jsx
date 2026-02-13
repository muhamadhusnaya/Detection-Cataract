export default function StatsOverlay({ fps, latency, status, interval }) {
    return (
        <div className="stats-overlay">
            <p>Status: {status}</p>
            <p>FPS: {fps}</p>
            <p>Latency: {latency.toFixed(1)} ms</p>
            <p>Interval: {interval} ms</p>
        </div>
    );
}
