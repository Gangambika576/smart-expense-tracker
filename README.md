# Smart Expense Tracker (Premium Edition) ✨

A modernized, AI-enhanced full-stack DevOps demonstration application featuring a Glassmorphism UI, real-time analytics, and automated expense categorization.

## Key Features
- **Smart Categorization**: Automatically identifies expense types (Food, Transport, Bills, etc.) based on descriptions.
- **Interactive Analytics**: Dynamic doughnut charts powered by Chart.js.
- **Premium UI**: Sleek dark-mode dashboard with backdrop-blur effects and fluid animations.
- **DevOps Ready**: Fully containerized with Docker, Jenkins Pipeline, and Kubernetes manifests.

## Review 1: Build + Docker + CI/CD

### 1. Application Working
To run locally using Node:
```cmd
cd Desktop\projects\smart
npm install
npm start
```
Go to `http://localhost:3000` to see the UI and test adding an expense.

### 2. Code Availability (Git)
Initialize git and push to your repo:
```cmd
git init
git add .
git commit -m "Initial commit of full-stack expense tracker"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 3. Docker Build & Jenkins Execution
- Configure Jenkins to point to your GitHub repo.
- Run the Jenkins Pipeline job (ensure it detects the `Jenkinsfile`).
- This will automatically execute: `Checkout` → `npm install` → `docker build` → `kubectl apply`.
- To manually verify the image:
```cmd
docker images | findstr smart-expense-tracker
```

## Review 2: Kubernetes Deployment (Minikube)

### Deploying to Minikube
Start minikube if not already running:
```cmd
minikube start
```

Point your shell to minikube's docker-daemon, build the image so K8s can see it (since we are not pushing to Docker Hub):
```cmd
@FOR /f "tokens=*" %i IN ('minikube -p minikube docker-env --shell cmd') DO @%i
docker build -t smart-expense-tracker:latest .
```

Apply the deployment and service YAML files:
```cmd
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
```

### Option B: Deploy using Terraform (IaC)
```cmd
cd terraform
terraform init
terraform apply -auto-approve
```

### Verification
```cmd
kubectl get pods
kubectl get services
```

### Application Access
Access the web application via Minikube IP and NodePort (30005):
```cmd
minikube service expense-tracker-service
```
Or directly get the URL:
```cmd
minikube service expense-tracker-service --url
```
