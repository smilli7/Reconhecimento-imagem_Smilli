# pyrefly: ignore [missing-import]
import pygame
from settings import *

class Bullet(pygame.sprite.Sprite):
    def __init__(self, x, y):
        super().__init__()
        # Desenhando o projétil (retângulo branco pequeno)
        self.image = pygame.Surface((BULLET_WIDTH, BULLET_HEIGHT))
        self.image.fill(WHITE)
        self.rect = self.image.get_rect()
        self.rect.bottom = y
        self.rect.centerx = x
        self.speedy = -BULLET_SPEED

    def update(self):
        self.rect.y += self.speedy
        
        # Destruir o tiro se ele passar do topo da tela
        if self.rect.bottom < 0:
            self.kill()
