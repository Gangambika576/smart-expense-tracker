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

        // Optional push stage - uncomment and provide valid registry if needed
        // stage('Docker Push') {
        //     steps {
        //         echo 'Pushing Docker Image...'
        //         // bat "docker push ${env.DOCKER_IMAGE}:${env.DOCKER_TAG}"
        //     }
        // }
    }
}
