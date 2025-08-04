import copy from './copy.json';

export function t(key) {
  return copy[ key ] || key;
}
