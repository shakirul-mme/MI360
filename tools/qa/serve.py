"""Open a QA-only localhost origin. Does not need pip packages."""
import functools
import http.server
import pathlib
import webbrowser

if __name__ == '__main__':
    root = pathlib.Path(__file__).resolve().parents[2]
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(root))
    with http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler) as server:
        url = f'http://127.0.0.1:{server.server_port}/tools/qa/browser.html'
        print('Open in Chrome:', url, flush=True)
        print('Keep this window open until the tests finish. Press Ctrl+C to stop.', flush=True)
        webbrowser.open_new_tab(url)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
