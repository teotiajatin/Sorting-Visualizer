export class SortingAlgorithms {
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    bubbleSort(arr) {
        let swaps = [];
        let n = arr.length;
        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                    swaps.push({ firstPostion: j, lastPosition: j + 1 });
                }
            }
        }
        return swaps;
    }

    selectionSort(arr) {
        let swaps = [];
        let n = arr.length;
        for (let i = 0; i < n - 1; i++) {
            let minIdx = i;
            for (let j = i + 1; j < n; j++) {
                if (arr[j] < arr[minIdx]) {
                    minIdx = j;
                }
            }
            if (minIdx !== i) {
                [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
                swaps.push({ firstPostion: i, lastPosition: minIdx });
            }
        }
        return swaps;
    }

    insertionSort(arr) {
        let swaps = [];
        let n = arr.length;
        for (let i = 1; i < n; i++) {
            let key = arr[i];
            let j = i - 1;
            while (j >= 0 && arr[j] > key) {
                arr[j + 1] = arr[j];
                swaps.push({ firstPostion: j + 1, lastPosition: j });
                j = j - 1;
            }
            arr[j + 1] = key;
        }
        return swaps;
    }

    mergeSort(arr) {
        let swaps = [];
        // pos[i] = original index of element currently at position i
        let pos = arr.map((val, idx) => idx);

        function merge(arr, l, m, r, pos) {
            let left = arr.slice(l, m + 1);
            let right = arr.slice(m + 1, r + 1);
            let leftPos = pos.slice(l, m + 1); // original indices of left elements
            let rightPos = pos.slice(m + 1, r + 1); // original indices of right elements
            let i = 0, j = 0, k = l;

            while (i < left.length && j < right.length) {
                if (left[i] <= right[j]) {
                    // Find where element with original index leftPos[i] currently is
                    let sourcePos = -1;
                    for (let p = l; p <= r; p++) {
                        if (pos[p] === leftPos[i]) {
                            sourcePos = p;
                            break;
                        }
                    }
                    if (sourcePos !== k && sourcePos !== -1) {
                        swaps.push({ firstPostion: k, lastPosition: sourcePos });
                        [arr[k], arr[sourcePos]] = [arr[sourcePos], arr[k]];
                        [pos[k], pos[sourcePos]] = [pos[sourcePos], pos[k]];
                    } else {
                        arr[k] = left[i];
                        pos[k] = leftPos[i];
                    }
                    i++;
                } else {
                    // Find where element with original index rightPos[j] currently is
                    let sourcePos = -1;
                    for (let p = l; p <= r; p++) {
                        if (pos[p] === rightPos[j]) {
                            sourcePos = p;
                            break;
                        }
                    }
                    if (sourcePos !== k && sourcePos !== -1) {
                        swaps.push({ firstPostion: k, lastPosition: sourcePos });
                        [arr[k], arr[sourcePos]] = [arr[sourcePos], arr[k]];
                        [pos[k], pos[sourcePos]] = [pos[sourcePos], pos[k]];
                    } else {
                        arr[k] = right[j];
                        pos[k] = rightPos[j];
                    }
                    j++;
                }
                k++;
            }
            while (i < left.length) {
                let sourcePos = -1;
                for (let p = l; p <= r; p++) {
                    if (pos[p] === leftPos[i]) {
                        sourcePos = p;
                        break;
                    }
                }
                if (sourcePos !== k && sourcePos !== -1) {
                    swaps.push({ firstPostion: k, lastPosition: sourcePos });
                    [arr[k], arr[sourcePos]] = [arr[sourcePos], arr[k]];
                    [pos[k], pos[sourcePos]] = [pos[sourcePos], pos[k]];
                } else {
                    arr[k] = left[i];
                    pos[k] = leftPos[i];
                }
                i++;
                k++;
            }
            while (j < right.length) {
                let sourcePos = -1;
                for (let p = l; p <= r; p++) {
                    if (pos[p] === rightPos[j]) {
                        sourcePos = p;
                        break;
                    }
                }
                if (sourcePos !== k && sourcePos !== -1) {
                    swaps.push({ firstPostion: k, lastPosition: sourcePos });
                    [arr[k], arr[sourcePos]] = [arr[sourcePos], arr[k]];
                    [pos[k], pos[sourcePos]] = [pos[sourcePos], pos[k]];
                } else {
                    arr[k] = right[j];
                    pos[k] = rightPos[j];
                }
                j++;
                k++;
            }
        }

        function mergeSortRecursive(arr, l, r, pos) {
            if (l >= r) return;
            let m = Math.floor((l + r) / 2);
            mergeSortRecursive(arr, l, m, pos);
            mergeSortRecursive(arr, m + 1, r, pos);
            merge(arr, l, m, r, pos);
        }

        mergeSortRecursive(arr, 0, arr.length - 1, pos);
        return swaps;
    }

    quickSort(arr) {
        let swaps = [];

        function partition(low, high) {
            let pivot = arr[high];
            let i = low - 1;

            for (let j = low; j < high; j++) {
                if (arr[j] < pivot) {
                    i++;
                    [arr[i], arr[j]] = [arr[j], arr[i]];
                    swaps.push({ firstPostion: i, lastPosition: j });
                }
            }
            [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
            swaps.push({ firstPostion: i + 1, lastPosition: high });

            return i + 1;
        }

        function quickSortHelper(low, high) {
            if (low < high) {
                let pi = partition(low, high);
                quickSortHelper(low, pi - 1);
                quickSortHelper(pi + 1, high);
            }
        }

        quickSortHelper(0, arr.length - 1);
        return swaps;
    }
}
