# Runs on the server, sent there by .github/workflows/deploy.yml with TAG, IMAGE, OWNER, TOKEN and VALUES set in front.
# The log of the workflow is public: nothing but the last line is printed.
set -euo pipefail
export KUBECONFIG=~/.kube/config
APP=almaty-2026
NS=sskd
DIR=$(mktemp -d)
trap 'rm -rf "$DIR"' EXIT
kubectl create secret docker-registry "$APP-ghcr-secret" --docker-server=ghcr.io --docker-username="$OWNER" --docker-password="$TOKEN" \
  -n "$NS" --dry-run=client -o yaml | kubectl apply -f - >/dev/null
cp -R ~/sskd-charts "$DIR/charts"
printf '%s' "$VALUES" | base64 -d > "$DIR/values.yml"
cd "$DIR/charts/sskd-app"
helm dependency update >/dev/null
helm upgrade --install "$APP" . -n "$NS" -f "$DIR/values.yml" --set "app.name=$APP" --set "app.image.repository=$IMAGE" --set "app.image.tag=$TAG" --wait --timeout 5m >/dev/null
echo "deployed $TAG"
