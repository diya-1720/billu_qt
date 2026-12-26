"""
Stage 3: Statistical Spike Detection (Explainable Data Science!)
----------------------------------------------------------------
Uses rolling Z-score to flag abnormal bursts in topic mentions:
    Z = (current_count - mean_baseline) / std_baseline
If Z >= 2.5, the topic is spiking far above normal hourly chatter.
"""

import math


def compute_z_score(current_count: float, history_counts: list[float]) -> float:
    if not history_counts:
        return 0.0
    mean = sum(history_counts) / len(history_counts)
    variance = sum((x - mean) ** 2 for x in history_counts) / len(history_counts)
    std = math.sqrt(variance)
    # Prevent division by zero on flat baselines
    if std < 1e-6:
        return 0.0 if current_count <= mean else 3.0
    return (current_count - mean) / std
