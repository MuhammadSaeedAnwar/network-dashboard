from app.config import settings


def test_browser_access(client):
    allowed = settings.cors_origin_list[0]
    for origin, status in [(allowed, 200), ("https://untrusted.invalid", 400)]:
        response = client.options("/api/hosts", headers={
            "Origin": origin,
            "Access-Control-Request-Method": "POST",
            "Access-Control-Request-Headers": "content-type",
        })
        assert response.status_code == status
        assert response.headers.get("access-control-allow-origin") == (
            origin if status == 200 else None
        )
