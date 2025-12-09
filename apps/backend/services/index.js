import { prisma } from "../config/prisma.js";

export const createLink = async (data) => {
  return await prisma.link.create({
    data,
  });
};

export const getAllLinks = async () => {
  return await prisma.link.findMany();
};

export const getLinkById = async (id) => {
  return await prisma.link.findUnique({
    where: { id },
  });
};

export const getLinkByShortUrl = async (shortUrl) => {
  return await prisma.link.findUnique({
    where: { shortUrl },
  });
};

export const updateLink = async (id, data) => {
  return await prisma.link.update({
    where: { id },
    data,
  });
};

export const deleteLink = async (id) => {
  return await prisma.link.delete({
    where: { id },
  });
};
