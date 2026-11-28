pipeline {
    agent any

    triggers {
        pollSCM('H/5 * * * *')
    }

    environment {
        IMAGE_NAME = 'playwright-tests:jenkins-test'
        CONTAINER_NAME = "playwright-tests-jenkins-${BUILD_NUMBER}"
    }

    stages {
        stage('Build Docker Image') {
            steps {
                bat 'docker build -t %IMAGE_NAME% .'
            }
        }

        stage('Run Tests in Container') {
            steps {
                bat 'docker run --name %CONTAINER_NAME% %IMAGE_NAME%'
            }
        }
    }

    post {
        always {
            bat returnStatus: true, script: 'docker cp %CONTAINER_NAME%:/app/playwright-report ./playwright-report'
            bat returnStatus: true, script: 'docker cp %CONTAINER_NAME%:/app/allure-results ./allure-results'
            bat returnStatus: true, script: 'docker cp %CONTAINER_NAME%:/app/test-results ./test-results'
            bat returnStatus: true, script: 'docker rm %CONTAINER_NAME%'

            publishHTML(target: [
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright HTML Report',
                keepAll: true,
                alwaysLinkToLastBuild: true,
                allowMissing: true
            ])

            allure results: [[path: 'allure-results']]

            archiveArtifacts artifacts: 'test-results/**, allure-results/**', allowEmptyArchive: true
        }
    }
}
