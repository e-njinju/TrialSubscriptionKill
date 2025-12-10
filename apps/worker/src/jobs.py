from celery_app import app
@app.task
def cancel_online(trial_id: str):
    print(f"[job] cancelling {trial_id}")
    # TODO: load YAML flow, run Playwright, update DB via API call
    return {"status": "ok"}
