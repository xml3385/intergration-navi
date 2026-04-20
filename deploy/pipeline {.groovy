pipeline {
    agent {
        node {
            label 'docker1'
        }
    }

    environment {
        KUBECONFIG_CREDENTIAL_ID = 'admin-deploy'
        REGISTRY = 'dockerhub.kubekey.local'
        DOCKERHUB_NAMESPACE = 'mine-intergration'
        NACOS_ENV = 'MINEAI_ID'
        K8S_NAMESPACE = 'mine-intergration'
    }

    stages {
        stage('clone code') {
            agent {
                node {
                    label 'docker1'
                }
            }
            steps {
                git(url: 'http://10.10.61.27:9099/visualcomputing/intergration/mine-integration.git', branch: 'master', changelog: true, poll: false, credentialsId: 'mkzy-gitlab-id')
            }
        }

        stage('vite build') {
            agent {
                node {
                    label 'docker1'
                }
            }
            steps {
                sh 'pnpm config set registry https://registry.npmmirror.com/'
                sh '''
                    pnpm install
                    pnpm build
                    '''
            }
        }

        stage('build image - ui') {
            agent {
                node {
                    label 'docker1'
                }
            }
            steps {

                withCredentials([usernamePassword(credentialsId: 'harbor-id', passwordVariable: 'DOCKER_PASSWORD', usernameVariable: 'DOCKER_USERNAME',)]) {
                    sh 'echo "$DOCKER_PASSWORD" | docker login $REGISTRY -u "$DOCKER_USERNAME" --password-stdin'
                }

                withEnv(["APP_NAME=mine-intergration-ui"]) {
                    sh 'docker build -t ${APP_NAME}:latest -f Dockerfile .'
                    sh 'docker tag ${APP_NAME}:latest $REGISTRY/$DOCKERHUB_NAMESPACE/${APP_NAME}:latest'
                    sh 'docker push $REGISTRY/$DOCKERHUB_NAMESPACE/${APP_NAME}:latest'
                }
            }
        }

        //不停机更新  kubectl apply -f intergration-ui.yml  --kubeconfig=./admin.conf
        stage('rolling update application') {
            agent {
                node {
                    label 'docker1'
                }
            }
            steps {
                sh '''cd ./deploy
                  kubectl rollout restart deployment ui-deployment -n mine-intergration --kubeconfig=./admin.conf
                  '''
            }
        }
    }
}