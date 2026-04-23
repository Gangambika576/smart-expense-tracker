provider "kubernetes" {
  config_path = "~/.kube/config"
}

resource "kubernetes_deployment" "expense_tracker" {
  metadata {
    name = "expense-tracker-deployment"
    labels = {
      app = "expense-tracker"
    }
  }

  spec {
    replicas = 2

    selector {
      match_labels = {
        app = "expense-tracker"
      }
    }

    template {
      metadata {
        labels = {
          app = "expense-tracker"
        }
      }

      spec {
        container {
          image = "smart-expense-tracker:latest"
          name  = "expense-tracker"

          port {
            container_port = 3000
          }

          resources {
            limits = {
              cpu    = "200m"
              memory = "128Mi"
            }
          }

          image_pull_policy = "Never"
        }
      }
    }
  }
}

resource "kubernetes_service" "expense_tracker_service" {
  metadata {
    name = "expense-tracker-service"
  }
  spec {
    selector = {
      app = "expense-tracker"
    }
    port {
      port        = 3000
      target_port = 3000
      node_port   = 30005
    }

    type = "NodePort"
  }
}
