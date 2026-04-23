pipeline {
    agent any
    
    environment {
        DOCKER_IMAGE = "smart-expense-tracker"
        DOCKER_TAG = "latest"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }
        
        stage('Build node app') {
            steps {
                echo 'Building node app...'
                // If this was a compiled app like React, we would run npm install + npm build here.
                // Since this is just a node.js server directly, we'll verify it runs by standard means.
                bat 'npm install'
            }
        }

        stage('Docker Build') {
            steps {
                echo 'Building Docker Image...'
                bat "docker build -t ${env.DOCKER_IMAGE}:${env.DOCKER_TAG} ."
            }
        }

        stage('Kubernetes Deploy') {
            steps {
                echo 'Deploying to Kubernetes...'
                // Using bat to run kubectl apply
                bat 'kubectl apply -f k8s/'
                echo 'Deployment complete!'
            }
        }
    }
}
