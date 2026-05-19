# pyrefly: ignore [missing-import]
import pygame
import random
from settings import *

class Asteroid(pygame.sprite.Sprite):
    def __init__(self, speed_multiplier=1.0):
        super().__init__()
        # Tamanho aleatório do asteroide
        size = random.randint(ASTEROID_MIN_SIZE, ASTEROID_MAX_SIZE)
        self.image = pygame.Surface((size, size))
        self.image.fill(RED)
        self.rect = self.image.get_rect()
        
        # Posição X aleatória, nasce um pouco acima da tela
        self.rect.x = random.randint(0, WIDTH - size)
        self.rect.y = random.randint(-100, -40)
        
        # Velocidade Y aleatória multiplicada pelo fator de dificuldade
        base_speed = random.randint(ASTEROID_MIN_SPEED, ASTEROID_MAX_SPEED)
        self.speedy = int(base_speed * speed_multiplier)

    def update(self):
        self.rect.y += self.speedy
